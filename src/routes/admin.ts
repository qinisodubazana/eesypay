import { Router } from 'express';
import { body, param, query } from 'express-validator';
import { AdminController } from '@/controllers/admin';
import { validateRequest } from '@/middleware/validation';
import { requireSuperAdmin } from '@/middleware/roleAuth';
import { rateLimit } from 'express-rate-limit';

const router = Router();

// Rate limiting for admin routes
const adminRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: { error: 'Too many admin requests, please try again later.' }
});

// Apply rate limiting to all admin routes
router.use(adminRateLimit);

// Apply super admin middleware to all routes
router.use(requireSuperAdmin);

// Dashboard and Analytics
router.get('/dashboard', AdminController.getDashboard);

router.get('/analytics', [
  query('startDate').optional().isISO8601(),
  query('endDate').optional().isISO8601(),
  query('type').optional().isIn(['revenue', 'users', 'licenses', 'payroll']),
  validateRequest
], AdminController.getAnalytics);

// Company Management
router.get('/companies', [
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 100 }),
  query('search').optional().isString(),
  query('status').optional().isIn(['active', 'suspended', 'expired', 'trial']),
  validateRequest
], AdminController.getAllCompanies);

router.get('/companies/:companyId', [
  param('companyId').isUUID(),
  validateRequest
], AdminController.getCompanyDetails);

router.put('/companies/:companyId', [
  param('companyId').isUUID(),
  body('name').optional().isString().trim().isLength({ min: 1 }),
  body('status').optional().isIn(['active', 'suspended', 'expired']),
  body('settings').optional().isObject(),
  validateRequest
], AdminController.updateCompany);

router.delete('/companies/:companyId', [
  param('companyId').isUUID(),
  validateRequest
], AdminController.deleteCompany);

// License Management
router.get('/licenses', [
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 100 }),
  query('planType').optional().isIn(['starter', 'professional', 'enterprise', 'custom']),
  query('status').optional().isIn(['active', 'suspended', 'expired', 'trial']),
  validateRequest
], AdminController.getAllLicenses);

router.get('/licenses/:licenseId', [
  param('licenseId').isUUID(),
  validateRequest
], AdminController.getLicenseDetails);

router.post('/licenses', [
  body('companyId').isUUID(),
  body('planType').isIn(['starter', 'professional', 'enterprise', 'custom']),
  body('maxEmployees').optional().isInt({ min: 1 }),
  body('features').optional().isArray(),
  body('monthlyPrice').optional().isFloat({ min: 0 }),
  body('autoRenew').optional().isBoolean(),
  validateRequest
], AdminController.createLicense);

router.put('/licenses/:licenseId', [
  param('licenseId').isUUID(),
  body('planType').optional().isIn(['starter', 'professional', 'enterprise', 'custom']),
  body('maxEmployees').optional().isInt({ min: 1 }),
  body('features').optional().isArray(),
  body('status').optional().isIn(['active', 'suspended', 'expired', 'trial']),
  body('monthlyPrice').optional().isFloat({ min: 0 }),
  body('autoRenew').optional().isBoolean(),
  validateRequest
], AdminController.updateLicense);

router.delete('/licenses/:licenseId', [
  param('licenseId').isUUID(),
  validateRequest
], AdminController.cancelLicense);

// User Management
router.get('/users', [
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 100 }),
  query('role').optional().isIn(['admin', 'manager', 'employee']),
  query('status').optional().isIn(['active', 'inactive', 'suspended']),
  validateRequest
], AdminController.getAllUsers);

router.get('/users/:userId', [
  param('userId').isUUID(),
  validateRequest
], AdminController.getUserDetails);

router.put('/users/:userId', [
  param('userId').isUUID(),
  body('role').optional().isIn(['admin', 'manager', 'employee']),
  body('status').optional().isIn(['active', 'inactive', 'suspended']),
  body('permissions').optional().isArray(),
  validateRequest
], AdminController.updateUser);

router.delete('/users/:userId', [
  param('userId').isUUID(),
  validateRequest
], AdminController.deleteUser);

// System Configuration
router.get('/config', AdminController.getSystemConfig);

router.put('/config', [
  body('licensePlans').optional().isObject(),
  body('systemSettings').optional().isObject(),
  body('featureFlags').optional().isObject(),
  validateRequest
], AdminController.updateSystemConfig);

// Billing and Revenue
router.get('/billing/overview', [
  query('startDate').optional().isISO8601(),
  query('endDate').optional().isISO8601(),
  validateRequest
], AdminController.getBillingOverview);

router.get('/billing/transactions', [
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 100 }),
  query('status').optional().isIn(['success', 'failed', 'pending']),
  query('startDate').optional().isISO8601(),
  query('endDate').optional().isISO8601(),
  validateRequest
], AdminController.getBillingTransactions);

router.get('/billing/companies/:companyId', [
  param('companyId').isUUID(),
  validateRequest
], AdminController.getCompanyBillingHistory);

// System Monitoring
router.get('/monitoring/health', AdminController.getSystemHealth);

router.get('/monitoring/logs', [
  query('level').optional().isIn(['error', 'warn', 'info', 'debug']),
  query('startDate').optional().isISO8601(),
  query('endDate').optional().isISO8601(),
  query('limit').optional().isInt({ min: 1, max: 1000 }),
  validateRequest
], AdminController.getSystemLogs);

router.get('/monitoring/performance', [
  query('startDate').optional().isISO8601(),
  query('endDate').optional().isISO8601(),
  validateRequest
], AdminController.getPerformanceMetrics);

// Backup and Maintenance
router.post('/backup/create', AdminController.createBackup);

router.get('/backup/list', AdminController.listBackups);

router.post('/backup/restore/:backupId', [
  param('backupId').isString(),
  validateRequest
], AdminController.restoreBackup);

router.post('/maintenance/cleanup', [
  body('olderThan').optional().isISO8601(),
  body('types').optional().isArray(),
  validateRequest
], AdminController.performMaintenance);

// Feature Management
router.get('/features', AdminController.getFeatureFlags);

router.put('/features/:feature', [
  param('feature').isString(),
  body('enabled').isBoolean(),
  body('config').optional().isObject(),
  validateRequest
], AdminController.updateFeatureFlag);

// Audit and Compliance
router.get('/audit/logs', [
  query('action').optional().isString(),
  query('userId').optional().isUUID(),
  query('resource').optional().isString(),
  query('startDate').optional().isISO8601(),
  query('endDate').optional().isISO8601(),
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 100 }),
  validateRequest
], AdminController.getAuditLogs);

router.get('/compliance/overview', AdminController.getComplianceOverview);

router.get('/compliance/companies/:companyId', [
  param('companyId').isUUID(),
  validateRequest
], AdminController.getCompanyCompliance);

// Notifications and Alerts
router.get('/notifications', [
  query('type').optional().isIn(['system', 'security', 'billing', 'license']),
  query('status').optional().isIn(['unread', 'read', 'resolved']),
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 100 }),
  validateRequest
], AdminController.getNotifications);

router.put('/notifications/:notificationId', [
  param('notificationId').isUUID(),
  body('status').isIn(['read', 'resolved']),
  validateRequest
], AdminController.updateNotification);

// API Usage and Limits
router.get('/api/usage', [
  query('companyId').optional().isUUID(),
  query('startDate').optional().isISO8601(),
  query('endDate').optional().isISO8601(),
  validateRequest
], AdminController.getApiUsage);

router.put('/api/limits/:companyId', [
  param('companyId').isUUID(),
  body('rateLimit').optional().isInt({ min: 1 }),
  body('dailyLimit').optional().isInt({ min: 1 }),
  validateRequest
], AdminController.updateApiLimits);

export default router;


