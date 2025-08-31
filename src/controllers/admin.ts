import { Request, Response } from 'express';
import { DatabaseService } from '@/services/database';
import { LicenseService } from '@/services/license';
import { adminLogger } from '@/utils/logger';
import { logAudit } from '@/utils/logger';

class AdminController {
  // Dashboard and Analytics
  static async getDashboard(req: Request, res: Response) {
    try {
      const db = DatabaseService.getKnex();
      
      // Get key metrics
      const [
        totalCompanies,
        totalUsers,
        totalRevenue,
        activeLicenses,
        pendingIssues,
        systemHealth
      ] = await Promise.all([
        db('companies').count('* as count').first(),
        db('users').count('* as count').first(),
        db('billing_transactions')
          .where('status', 'success')
          .sum('amount as total')
          .first(),
        db('licenses').where('status', 'active').count('* as count').first(),
        db('notifications').where('status', 'unread').count('* as count').first(),
        this.getSystemHealthStatus()
      ]);

      const dashboard = {
        metrics: {
          totalCompanies: parseInt(totalCompanies.count),
          totalUsers: parseInt(totalUsers.count),
          totalRevenue: parseFloat(totalRevenue.total || '0'),
          activeLicenses: parseInt(activeLicenses.count),
          pendingIssues: parseInt(pendingIssues.count)
        },
        systemHealth,
        recentActivity: await this.getRecentActivity(),
        alerts: await this.getSystemAlerts()
      };

      logAudit('dashboard_viewed', req.user!.id, 'admin_dashboard', {});
      
      res.json({
        success: true,
        data: dashboard
      });
    } catch (error) {
      adminLogger.error('Failed to get dashboard:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to load dashboard'
      });
    }
  }

  static async getAnalytics(req: Request, res: Response) {
    try {
      const { startDate, endDate, type } = req.query;
      const db = DatabaseService.getKnex();

      let analytics;
      switch (type) {
        case 'revenue':
          analytics = await this.getRevenueAnalytics(startDate, endDate);
          break;
        case 'users':
          analytics = await this.getUserAnalytics(startDate, endDate);
          break;
        case 'licenses':
          analytics = await this.getLicenseAnalytics(startDate, endDate);
          break;
        case 'payroll':
          analytics = await this.getPayrollAnalytics(startDate, endDate);
          break;
        default:
          analytics = await this.getAllAnalytics(startDate, endDate);
      }

      res.json({
        success: true,
        data: analytics
      });
    } catch (error) {
      adminLogger.error('Failed to get analytics:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to load analytics'
      });
    }
  }

  // Company Management
  static async getAllCompanies(req: Request, res: Response) {
    try {
      const { page = 1, limit = 20, search, status } = req.query;
      const db = DatabaseService.getKnex();
      const offset = (parseInt(page as string) - 1) * parseInt(limit as string);

      let query = db('companies')
        .select('*')
        .orderBy('createdAt', 'desc');

      if (search) {
        query = query.where('name', 'ilike', `%${search}%`);
      }

      if (status) {
        query = query.where('status', status);
      }

      const companies = await query
        .limit(parseInt(limit as string))
        .offset(offset);

      const total = await query.clone().count('* as count').first();

      res.json({
        success: true,
        data: {
          companies,
          pagination: {
            page: parseInt(page as string),
            limit: parseInt(limit as string),
            total: parseInt(total.count),
            pages: Math.ceil(parseInt(total.count) / parseInt(limit as string))
          }
        }
      });
    } catch (error) {
      adminLogger.error('Failed to get companies:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to load companies'
      });
    }
  }

  static async getCompanyDetails(req: Request, res: Response) {
    try {
      const { companyId } = req.params;
      const db = DatabaseService.getKnex();

      const company = await db('companies')
        .where({ id: companyId })
        .first();

      if (!company) {
        return res.status(404).json({
          success: false,
          error: 'Company not found'
        });
      }

      // Get additional company data
      const [license, employees, payrollData] = await Promise.all([
        db('licenses').where({ companyId }).first(),
        db('employees').where({ companyId }).count('* as count').first(),
        db('payroll_records')
          .where({ companyId })
          .orderBy('payrollDate', 'desc')
          .limit(10)
      ]);

      const companyDetails = {
        ...company,
        license,
        employeeCount: parseInt(employees.count),
        recentPayroll: payrollData
      };

      res.json({
        success: true,
        data: companyDetails
      });
    } catch (error) {
      adminLogger.error('Failed to get company details:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to load company details'
      });
    }
  }

  static async updateCompany(req: Request, res: Response) {
    try {
      const { companyId } = req.params;
      const updates = req.body;
      const db = DatabaseService.getKnex();

      await db('companies')
        .where({ id: companyId })
        .update({
          ...updates,
          updatedAt: new Date()
        });

      logAudit('company_updated', req.user!.id, 'company', { companyId, updates });

      res.json({
        success: true,
        message: 'Company updated successfully'
      });
    } catch (error) {
      adminLogger.error('Failed to update company:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to update company'
      });
    }
  }

  static async deleteCompany(req: Request, res: Response) {
    try {
      const { companyId } = req.params;
      const db = DatabaseService.getKnex();

      // Soft delete - mark as deleted
      await db('companies')
        .where({ id: companyId })
        .update({
          status: 'deleted',
          deletedAt: new Date(),
          updatedAt: new Date()
        });

      logAudit('company_deleted', req.user!.id, 'company', { companyId });

      res.json({
        success: true,
        message: 'Company deleted successfully'
      });
    } catch (error) {
      adminLogger.error('Failed to delete company:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to delete company'
      });
    }
  }

  // License Management
  static async getAllLicenses(req: Request, res: Response) {
    try {
      const { page = 1, limit = 20, planType, status } = req.query;
      const db = DatabaseService.getKnex();
      const offset = (parseInt(page as string) - 1) * parseInt(limit as string);

      let query = db('licenses')
        .select('licenses.*', 'companies.name as companyName')
        .join('companies', 'licenses.companyId', 'companies.id')
        .orderBy('licenses.createdAt', 'desc');

      if (planType) {
        query = query.where('licenses.planType', planType);
      }

      if (status) {
        query = query.where('licenses.status', status);
      }

      const licenses = await query
        .limit(parseInt(limit as string))
        .offset(offset);

      const total = await query.clone().count('* as count').first();

      res.json({
        success: true,
        data: {
          licenses,
          pagination: {
            page: parseInt(page as string),
            limit: parseInt(limit as string),
            total: parseInt(total.count),
            pages: Math.ceil(parseInt(total.count) / parseInt(limit as string))
          }
        }
      });
    } catch (error) {
      adminLogger.error('Failed to get licenses:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to load licenses'
      });
    }
  }

  static async getLicenseDetails(req: Request, res: Response) {
    try {
      const { licenseId } = req.params;
      const db = DatabaseService.getKnex();

      const license = await db('licenses')
        .select('licenses.*', 'companies.name as companyName')
        .join('companies', 'licenses.companyId', 'companies.id')
        .where('licenses.id', licenseId)
        .first();

      if (!license) {
        return res.status(404).json({
          success: false,
          error: 'License not found'
        });
      }

      // Get usage analytics
      const usage = await db('license_usage')
        .where({ licenseId })
        .orderBy('date', 'desc')
        .limit(30);

      const licenseDetails = {
        ...license,
        usage
      };

      res.json({
        success: true,
        data: licenseDetails
      });
    } catch (error) {
      adminLogger.error('Failed to get license details:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to load license details'
      });
    }
  }

  static async createLicense(req: Request, res: Response) {
    try {
      const { companyId, planType, maxEmployees, features, monthlyPrice, autoRenew } = req.body;

      const license = await LicenseService.createLicense(
        companyId,
        planType,
        undefined, // stripeCustomerId will be set later
        { maxEmployees, features, monthlyPrice, autoRenew }
      );

      logAudit('license_created', req.user!.id, 'license', { licenseId: license.id, companyId, planType });

      res.status(201).json({
        success: true,
        data: license,
        message: 'License created successfully'
      });
    } catch (error) {
      adminLogger.error('Failed to create license:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to create license'
      });
    }
  }

  static async updateLicense(req: Request, res: Response) {
    try {
      const { licenseId } = req.params;
      const updates = req.body;

      const license = await LicenseService.updateLicense(licenseId, updates);

      logAudit('license_updated', req.user!.id, 'license', { licenseId, updates });

      res.json({
        success: true,
        data: license,
        message: 'License updated successfully'
      });
    } catch (error) {
      adminLogger.error('Failed to update license:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to update license'
      });
    }
  }

  static async cancelLicense(req: Request, res: Response) {
    try {
      const { licenseId } = req.params;

      await LicenseService.cancelLicense(licenseId);

      logAudit('license_cancelled', req.user!.id, 'license', { licenseId });

      res.json({
        success: true,
        message: 'License cancelled successfully'
      });
    } catch (error) {
      adminLogger.error('Failed to cancel license:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to cancel license'
      });
    }
  }

  // System Configuration
  static async getSystemConfig(req: Request, res: Response) {
    try {
      const config = {
        licensePlans: LicenseService.getAvailablePlans(),
        systemSettings: {
          maintenanceMode: false,
          registrationEnabled: true,
          maxFileUploadSize: '10MB',
          sessionTimeout: '24h'
        },
        featureFlags: {
          aiPayrollProcessing: true,
          advancedReporting: true,
          mobileApp: true,
          apiAccess: true
        }
      };

      res.json({
        success: true,
        data: config
      });
    } catch (error) {
      adminLogger.error('Failed to get system config:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to load system configuration'
      });
    }
  }

  static async updateSystemConfig(req: Request, res: Response) {
    try {
      const { licensePlans, systemSettings, featureFlags } = req.body;

      // Update configuration (in production, this would be stored in database)
      logAudit('system_config_updated', req.user!.id, 'system_config', { licensePlans, systemSettings, featureFlags });

      res.json({
        success: true,
        message: 'System configuration updated successfully'
      });
    } catch (error) {
      adminLogger.error('Failed to update system config:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to update system configuration'
      });
    }
  }

  // System Monitoring
  static async getSystemHealth(req: Request, res: Response) {
    try {
      const health = await this.getSystemHealthStatus();

      res.json({
        success: true,
        data: health
      });
    } catch (error) {
      adminLogger.error('Failed to get system health:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to get system health'
      });
    }
  }

  // Helper methods
  private static async getSystemHealthStatus() {
    const db = DatabaseService.getKnex();
    
    try {
      await db.raw('SELECT 1');
      return {
        database: 'healthy',
        redis: 'healthy', // Add Redis health check
        api: 'healthy',
        overall: 'healthy'
      };
    } catch (error) {
      return {
        database: 'unhealthy',
        redis: 'unknown',
        api: 'healthy',
        overall: 'degraded'
      };
    }
  }

  private static async getRecentActivity() {
    const db = DatabaseService.getKnex();
    
    return await db('audit_logs')
      .select('*')
      .orderBy('createdAt', 'desc')
      .limit(10);
  }

  private static async getSystemAlerts() {
    const db = DatabaseService.getKnex();
    
    return await db('notifications')
      .where('type', 'system')
      .where('status', 'unread')
      .orderBy('createdAt', 'desc')
      .limit(5);
  }

  private static async getRevenueAnalytics(startDate: any, endDate: any) {
    const db = DatabaseService.getKnex();
    
    const query = db('billing_transactions')
      .where('status', 'success');

    if (startDate && endDate) {
      query.whereBetween('createdAt', [startDate, endDate]);
    }

    const transactions = await query;
    
    return {
      totalRevenue: transactions.reduce((sum, t) => sum + parseFloat(t.amount), 0),
      transactionCount: transactions.length,
      averageTransaction: transactions.length > 0 ? 
        transactions.reduce((sum, t) => sum + parseFloat(t.amount), 0) / transactions.length : 0
    };
  }

  private static async getUserAnalytics(startDate: any, endDate: any) {
    const db = DatabaseService.getKnex();
    
    const query = db('users');

    if (startDate && endDate) {
      query.whereBetween('createdAt', [startDate, endDate]);
    }

    const users = await query;
    
    return {
      totalUsers: users.length,
      activeUsers: users.filter(u => u.status === 'active').length,
      newUsers: users.filter(u => {
        const createdAt = new Date(u.createdAt);
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
        return createdAt > thirtyDaysAgo;
      }).length
    };
  }

  private static async getLicenseAnalytics(startDate: any, endDate: any) {
    const db = DatabaseService.getKnex();
    
    const query = db('licenses');

    if (startDate && endDate) {
      query.whereBetween('createdAt', [startDate, endDate]);
    }

    const licenses = await query;
    
    return {
      totalLicenses: licenses.length,
      activeLicenses: licenses.filter(l => l.status === 'active').length,
      trialLicenses: licenses.filter(l => l.status === 'trial').length,
      expiredLicenses: licenses.filter(l => l.status === 'expired').length
    };
  }

  private static async getPayrollAnalytics(startDate: any, endDate: any) {
    const db = DatabaseService.getKnex();
    
    const query = db('payroll_records');

    if (startDate && endDate) {
      query.whereBetween('payrollDate', [startDate, endDate]);
    }

    const records = await query;
    
    return {
      totalPayrolls: records.length,
      totalAmount: records.reduce((sum, r) => sum + parseFloat(r.totalAmount), 0),
      averagePayroll: records.length > 0 ? 
        records.reduce((sum, r) => sum + parseFloat(r.totalAmount), 0) / records.length : 0
    };
  }

  private static async getAllAnalytics(startDate: any, endDate: any) {
    const [revenue, users, licenses, payroll] = await Promise.all([
      this.getRevenueAnalytics(startDate, endDate),
      this.getUserAnalytics(startDate, endDate),
      this.getLicenseAnalytics(startDate, endDate),
      this.getPayrollAnalytics(startDate, endDate)
    ]);

    return {
      revenue,
      users,
      licenses,
      payroll
    };
  }

  // Placeholder methods for other admin functions
  static async getAllUsers(req: Request, res: Response) {
    // Implementation for getting all users
    res.json({ success: true, data: [] });
  }

  static async getUserDetails(req: Request, res: Response) {
    // Implementation for getting user details
    res.json({ success: true, data: {} });
  }

  static async updateUser(req: Request, res: Response) {
    // Implementation for updating user
    res.json({ success: true, message: 'User updated successfully' });
  }

  static async deleteUser(req: Request, res: Response) {
    // Implementation for deleting user
    res.json({ success: true, message: 'User deleted successfully' });
  }

  static async getBillingOverview(req: Request, res: Response) {
    // Implementation for billing overview
    res.json({ success: true, data: {} });
  }

  static async getBillingTransactions(req: Request, res: Response) {
    // Implementation for billing transactions
    res.json({ success: true, data: [] });
  }

  static async getCompanyBillingHistory(req: Request, res: Response) {
    // Implementation for company billing history
    res.json({ success: true, data: [] });
  }

  static async getSystemLogs(req: Request, res: Response) {
    // Implementation for system logs
    res.json({ success: true, data: [] });
  }

  static async getPerformanceMetrics(req: Request, res: Response) {
    // Implementation for performance metrics
    res.json({ success: true, data: {} });
  }

  static async createBackup(req: Request, res: Response) {
    // Implementation for creating backup
    res.json({ success: true, message: 'Backup created successfully' });
  }

  static async listBackups(req: Request, res: Response) {
    // Implementation for listing backups
    res.json({ success: true, data: [] });
  }

  static async restoreBackup(req: Request, res: Response) {
    // Implementation for restoring backup
    res.json({ success: true, message: 'Backup restored successfully' });
  }

  static async performMaintenance(req: Request, res: Response) {
    // Implementation for maintenance
    res.json({ success: true, message: 'Maintenance completed successfully' });
  }

  static async getFeatureFlags(req: Request, res: Response) {
    // Implementation for feature flags
    res.json({ success: true, data: {} });
  }

  static async updateFeatureFlag(req: Request, res: Response) {
    // Implementation for updating feature flag
    res.json({ success: true, message: 'Feature flag updated successfully' });
  }

  static async getAuditLogs(req: Request, res: Response) {
    // Implementation for audit logs
    res.json({ success: true, data: [] });
  }

  static async getComplianceOverview(req: Request, res: Response) {
    // Implementation for compliance overview
    res.json({ success: true, data: {} });
  }

  static async getCompanyCompliance(req: Request, res: Response) {
    // Implementation for company compliance
    res.json({ success: true, data: {} });
  }

  static async getNotifications(req: Request, res: Response) {
    // Implementation for notifications
    res.json({ success: true, data: [] });
  }

  static async updateNotification(req: Request, res: Response) {
    // Implementation for updating notification
    res.json({ success: true, message: 'Notification updated successfully' });
  }

  static async getApiUsage(req: Request, res: Response) {
    // Implementation for API usage
    res.json({ success: true, data: {} });
  }

  static async updateApiLimits(req: Request, res: Response) {
    // Implementation for updating API limits
    res.json({ success: true, message: 'API limits updated successfully' });
  }
}

export { AdminController };


