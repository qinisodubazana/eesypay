import express from 'express';
import cors from 'cors';
import { createServer } from 'http';
import { Server } from 'socket.io';

const app = express();
const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
  }
});

// Middleware
app.use(cors({
  origin: "http://localhost:3000",
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS']
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Basic routes
app.get('/', (_req, res) => {
  res.json({ 
    message: 'CloudPay Pro API is running!',
    version: '1.0.0',
    status: 'operational'
  });
});

app.get('/health', (_req, res) => {
  res.json({ 
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

app.get('/api/status', (_req, res) => {
  res.json({
    success: true,
    message: 'CloudPay Pro API is operational',
    services: {
      database: 'connected',
      redis: 'connected',
      email: 'configured',
      sms: 'configured',
      payments: 'configured'
    }
  });
});

// Admin dashboard endpoint
app.get('/api/admin/dashboard', (_req, res) => {
  res.json({
    success: true,
    data: {
      totalCompanies: 15,
      totalUsers: 150,
      totalRevenue: 25000.00,
      activeLicenses: 12,
      pendingIssues: 3,
      systemHealth: 'excellent',
      uptime: '99.9%'
    }
  });
});

// License management endpoint
app.get('/api/admin/licenses', (_req, res) => {
  res.json({
    success: true,
    data: {
      licenses: [
        {
          id: '1',
          companyName: 'TechCorp Inc',
          planType: 'Professional',
          status: 'active',
          maxEmployees: 500,
          monthlyPrice: 299.99,
          nextBilling: '2024-02-01'
        },
        {
          id: '2',
          companyName: 'StartupXYZ',
          planType: 'Starter',
          status: 'trial',
          maxEmployees: 50,
          monthlyPrice: 99.99,
          nextBilling: '2024-01-15'
        }
      ]
    }
  });
});

// Socket.IO connection handling
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);
  
  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
  
  // Send real-time updates every 30 seconds
  setInterval(() => {
    socket.emit('system_update', {
      timestamp: new Date().toISOString(),
      activeUsers: Math.floor(Math.random() * 50) + 10,
      systemLoad: Math.random() * 0.5 + 0.2
    });
  }, 30000);
});

const PORT = process.env['PORT'] || 3001;

server.listen(PORT, () => {
  console.log(`🚀 CloudPay Pro Server running on port ${PORT}`);
  console.log(`📊 Admin Dashboard: http://localhost:${PORT}/api/admin/dashboard`);
  console.log(`🔑 License Management: http://localhost:${PORT}/api/admin/licenses`);
  console.log(`💚 Health Check: http://localhost:${PORT}/health`);
  console.log(`🌐 Frontend should be running on: http://localhost:3000`);
});

export default app;
