import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import { createServer } from 'http';
import { Server } from 'socket.io';
import dotenv from 'dotenv';

// Import configurations
import { config } from '@/config';
import { logger } from '@/utils/logger';
import { errorHandler } from '@/middleware/errorHandler';
import { notFoundHandler } from '@/middleware/notFoundHandler';
import { authMiddleware } from '@/middleware/auth';

// Import routes
import authRoutes from '@/routes/auth';
import userRoutes from '@/routes/users';
import companyRoutes from '@/routes/companies';
import employeeRoutes from '@/routes/employees';
import payrollRoutes from '@/routes/payroll';
import licenseRoutes from '@/routes/licenses';
import adminRoutes from '@/routes/admin';
import aiRoutes from '@/routes/ai';
import reportsRoutes from '@/routes/reports';
import billingRoutes from '@/routes/billing';

// Import services
import { DatabaseService } from '@/services/database';
import { RedisService } from '@/services/redis';
import { LicenseService } from '@/services/license';
import { NotificationService } from '@/services/notification';

// Load environment variables
dotenv.config();

class CloudPayServer {
  private app: express.Application;
  private server: any;
  private io: Server;

  constructor() {
    this.app = express();
    this.server = createServer(this.app);
    this.io = new Server(this.server, {
      cors: {
        origin: config.security.corsOrigin,
        methods: ['GET', 'POST', 'PUT', 'DELETE'],
        credentials: true
      }
    });

    this.initializeMiddleware();
    this.initializeRoutes();
    this.initializeSocketIO();
    this.initializeErrorHandling();
  }

  private initializeMiddleware(): void {
    // Security middleware
    this.app.use(helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          styleSrc: ["'self'", "'unsafe-inline'"],
          scriptSrc: ["'self'"],
          imgSrc: ["'self'", "data:", "https:"],
        },
      },
    }));

    // CORS configuration
    this.app.use(cors({
      origin: config.security.corsOrigin,
      credentials: true,
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
    }));

    // Compression
    this.app.use(compression());

    // Request logging
    this.app.use(morgan('combined', {
      stream: {
        write: (message: string) => logger.info(message.trim())
      }
    }));

    // Rate limiting
    const limiter = rateLimit({
      windowMs: config.security.rateLimitWindowMs,
      max: config.security.rateLimitMaxRequests,
      message: {
        error: 'Too many requests from this IP, please try again later.'
      },
      standardHeaders: true,
      legacyHeaders: false,
    });
    this.app.use('/api/', limiter);

    // Body parsing
    this.app.use(express.json({ limit: '10mb' }));
    this.app.use(express.urlencoded({ extended: true, limit: '10mb' }));

    // Health check endpoint
    this.app.get('/health', (req, res) => {
      res.status(200).json({
        status: 'OK',
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
        environment: config.nodeEnv,
        version: process.env.npm_package_version || '1.0.0'
      });
    });
  }

  private initializeRoutes(): void {
    // API documentation
    if (config.development.enableSwagger) {
      const swaggerUi = require('swagger-ui-express');
      const swaggerSpec = require('@/config/swagger');
      this.app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
    }

    // Public routes
    this.app.use('/api/auth', authRoutes);
    this.app.use('/api/ai', aiRoutes);

    // Protected routes
    this.app.use('/api/users', authMiddleware, userRoutes);
    this.app.use('/api/companies', authMiddleware, companyRoutes);
    this.app.use('/api/employees', authMiddleware, employeeRoutes);
    this.app.use('/api/payroll', authMiddleware, payrollRoutes);
    this.app.use('/api/licenses', authMiddleware, licenseRoutes);
    this.app.use('/api/reports', authMiddleware, reportsRoutes);
    this.app.use('/api/billing', authMiddleware, billingRoutes);

    // Admin routes (super admin only)
    this.app.use('/api/admin', authMiddleware, adminRoutes);

    // 404 handler
    this.app.use('*', notFoundHandler);
  }

  private initializeSocketIO(): void {
    this.io.on('connection', (socket) => {
      logger.info(`Client connected: ${socket.id}`);

      // Join company room for real-time updates
      socket.on('join-company', (companyId: string) => {
        socket.join(`company-${companyId}`);
        logger.info(`Client ${socket.id} joined company room: ${companyId}`);
      });

      // Handle payroll processing updates
      socket.on('payroll-processing', (data) => {
        socket.to(`company-${data.companyId}`).emit('payroll-update', data);
      });

      // Handle real-time notifications
      socket.on('notification', (data) => {
        socket.to(`company-${data.companyId}`).emit('new-notification', data);
      });

      socket.on('disconnect', () => {
        logger.info(`Client disconnected: ${socket.id}`);
      });
    });

    // Make io available to routes
    this.app.set('io', this.io);
  }

  private initializeErrorHandling(): void {
    // Global error handler
    this.app.use(errorHandler);
  }

  public async start(): Promise<void> {
    try {
      // Initialize services
      await DatabaseService.initialize();
      await RedisService.initialize();
      await LicenseService.initialize();
      await NotificationService.initialize();

      // Start server
      this.server.listen(config.port, () => {
        logger.info(`🚀 CloudPay Pro Server running on port ${config.port}`);
        logger.info(`📊 Environment: ${config.nodeEnv}`);
        logger.info(`🔗 API Documentation: http://localhost:${config.port}/api/docs`);
        logger.info(`💻 Admin Panel: http://localhost:${config.port}/admin`);
      });

      // Graceful shutdown
      process.on('SIGTERM', () => this.gracefulShutdown());
      process.on('SIGINT', () => this.gracefulShutdown());

    } catch (error) {
      logger.error('Failed to start server:', error);
      process.exit(1);
    }
  }

  private async gracefulShutdown(): Promise<void> {
    logger.info('🛑 Shutting down gracefully...');
    
    try {
      await DatabaseService.close();
      await RedisService.close();
      this.server.close(() => {
        logger.info('✅ Server closed successfully');
        process.exit(0);
      });
    } catch (error) {
      logger.error('Error during shutdown:', error);
      process.exit(1);
    }
  }
}

// Start the server
const server = new CloudPayServer();
server.start().catch((error) => {
  logger.error('Failed to start CloudPay Pro server:', error);
  process.exit(1);
});

export default server;

