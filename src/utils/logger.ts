import winston from 'winston';
import DailyRotateFile from 'winston-daily-rotate-file';
import { config } from '@/config';

// Define log levels
const levels = {
  error: 0,
  warn: 1,
  info: 2,
  http: 3,
  debug: 4,
};

// Define colors for each level
const colors = {
  error: 'red',
  warn: 'yellow',
  info: 'green',
  http: 'magenta',
  debug: 'white',
};

// Tell winston that you want to link the colors
winston.addColors(colors);

// Define which level to log based on environment
const level = () => {
  const env = config.nodeEnv || 'development';
  const isDevelopment = env === 'development';
  return isDevelopment ? 'debug' : 'warn';
};

// Define format for logs
const format = winston.format.combine(
  winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss:ms' }),
  winston.format.colorize({ all: true }),
  winston.format.printf(
    (info) => `${info.timestamp} ${info.level}: ${info.message}`,
  ),
);

// Define transports
const transports = [
  // Console transport
  new winston.transports.Console({
    format: winston.format.combine(
      winston.format.colorize(),
      winston.format.simple()
    )
  }),

  // Error log file
  new DailyRotateFile({
    filename: 'logs/error-%DATE%.log',
    datePattern: 'YYYY-MM-DD',
    level: 'error',
    format: winston.format.combine(
      winston.format.timestamp(),
      winston.format.json()
    ),
    maxSize: '20m',
    maxFiles: '14d',
  }),

  // Combined log file
  new DailyRotateFile({
    filename: 'logs/combined-%DATE%.log',
    datePattern: 'YYYY-MM-DD',
    format: winston.format.combine(
      winston.format.timestamp(),
      winston.format.json()
    ),
    maxSize: '20m',
    maxFiles: '14d',
  }),

  // HTTP requests log file
  new DailyRotateFile({
    filename: 'logs/http-%DATE%.log',
    datePattern: 'YYYY-MM-DD',
    level: 'http',
    format: winston.format.combine(
      winston.format.timestamp(),
      winston.format.json()
    ),
    maxSize: '20m',
    maxFiles: '7d',
  }),
];

// Create the logger
export const logger = winston.createLogger({
  level: level(),
  levels,
  format,
  transports,
  exitOnError: false,
});

// Create a stream object for Morgan
export const stream = {
  write: (message: string) => {
    logger.http(message.trim());
  },
};

// Custom logger methods for different contexts
export const createLogger = (context: string) => ({
  error: (message: string, meta?: any) => {
    logger.error(`[${context}] ${message}`, meta);
  },
  warn: (message: string, meta?: any) => {
    logger.warn(`[${context}] ${message}`, meta);
  },
  info: (message: string, meta?: any) => {
    logger.info(`[${context}] ${message}`, meta);
  },
  http: (message: string, meta?: any) => {
    logger.http(`[${context}] ${message}`, meta);
  },
  debug: (message: string, meta?: any) => {
    logger.debug(`[${context}] ${message}`, meta);
  },
});

// Specialized loggers for different parts of the application
export const authLogger = createLogger('AUTH');
export const payrollLogger = createLogger('PAYROLL');
export const licenseLogger = createLogger('LICENSE');
export const aiLogger = createLogger('AI');
export const billingLogger = createLogger('BILLING');
export const adminLogger = createLogger('ADMIN');
export const databaseLogger = createLogger('DATABASE');
export const redisLogger = createLogger('REDIS');

// Error logging with stack trace
export const logError = (error: Error, context?: string) => {
  const errorMessage = context ? `[${context}] ${error.message}` : error.message;
  logger.error(errorMessage, {
    stack: error.stack,
    name: error.name,
    context,
    timestamp: new Date().toISOString(),
  });
};

// Performance logging
export const logPerformance = (operation: string, duration: number, meta?: any) => {
  logger.info(`Performance: ${operation} took ${duration}ms`, {
    operation,
    duration,
    ...meta,
  });
};

// Security logging
export const logSecurity = (event: string, details: any) => {
  logger.warn(`Security Event: ${event}`, {
    event,
    details,
    timestamp: new Date().toISOString(),
    ip: details.ip,
    userAgent: details.userAgent,
    userId: details.userId,
  });
};

// Audit logging
export const logAudit = (action: string, userId: string, resource: string, details?: any) => {
  logger.info(`Audit: ${action}`, {
    action,
    userId,
    resource,
    details,
    timestamp: new Date().toISOString(),
  });
};

export default logger;

