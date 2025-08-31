import { DatabaseService } from './database';
import { logger, licenseLogger } from '@/utils/logger';
import { config } from '@/config';
import Stripe from 'stripe';
import { v4 as uuidv4 } from 'uuid';

// Initialize Stripe
const stripe = new Stripe(config.stripe.secretKey, {
  apiVersion: '2023-10-16',
});

export interface License {
  id: string;
  companyId: string;
  planType: 'starter' | 'professional' | 'enterprise' | 'custom';
  maxEmployees: number;
  features: string[];
  status: 'active' | 'suspended' | 'expired' | 'trial';
  startDate: Date;
  endDate: Date;
  trialEndDate?: Date;
  stripeCustomerId?: string;
  stripeSubscriptionId?: string;
  monthlyPrice: number;
  currency: string;
  autoRenew: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface LicenseUsage {
  id: string;
  licenseId: string;
  companyId: string;
  employeeCount: number;
  featureUsage: Record<string, number>;
  date: Date;
  createdAt: Date;
}

export interface LicensePlan {
  type: 'starter' | 'professional' | 'enterprise' | 'custom';
  name: string;
  maxEmployees: number;
  features: string[];
  monthlyPrice: number;
  currency: string;
  description: string;
}

class LicenseService {
  private static instance: LicenseService;
  private db: any;

  private constructor() {
    this.db = DatabaseService.getKnex();
  }

  public static getInstance(): LicenseService {
    if (!LicenseService.instance) {
      LicenseService.instance = new LicenseService();
    }
    return LicenseService.instance;
  }

  public async initialize(): Promise<void> {
    try {
      licenseLogger.info('Initializing License Service...');
      
      // Start license monitoring
      this.startLicenseMonitoring();
      
      licenseLogger.info('License Service initialized successfully');
    } catch (error) {
      licenseLogger.error('Failed to initialize License Service:', error);
      throw error;
    }
  }

  // License Plans Configuration
  private readonly licensePlans: Record<string, LicensePlan> = {
    starter: {
      type: 'starter',
      name: 'Starter Plan',
      maxEmployees: config.license.maxEmployeesStarter,
      features: [
        'basic_payroll',
        'employee_management',
        'basic_reporting',
        'email_support',
        'mobile_app'
      ],
      monthlyPrice: 29.99,
      currency: 'USD',
      description: 'Perfect for small businesses with up to 50 employees'
    },
    professional: {
      type: 'professional',
      name: 'Professional Plan',
      maxEmployees: config.license.maxEmployeesProfessional,
      features: [
        'advanced_payroll',
        'employee_management',
        'advanced_reporting',
        'ai_automation',
        'priority_support',
        'mobile_app',
        'api_access',
        'custom_integrations'
      ],
      monthlyPrice: 99.99,
      currency: 'USD',
      description: 'Ideal for growing businesses with up to 500 employees'
    },
    enterprise: {
      type: 'enterprise',
      name: 'Enterprise Plan',
      maxEmployees: -1, // Unlimited
      features: [
        'enterprise_payroll',
        'employee_management',
        'advanced_reporting',
        'ai_automation',
        'dedicated_support',
        'mobile_app',
        'api_access',
        'custom_integrations',
        'white_label',
        'advanced_analytics',
        'compliance_tools',
        'multi_location'
      ],
      monthlyPrice: 299.99,
      currency: 'USD',
      description: 'Complete solution for large enterprises with unlimited employees'
    }
  };

  // Create a new license
  public async createLicense(companyId: string, planType: string, stripeCustomerId?: string): Promise<License> {
    try {
      const plan = this.licensePlans[planType];
      if (!plan) {
        throw new Error(`Invalid plan type: ${planType}`);
      }

      const trialEndDate = new Date();
      trialEndDate.setDate(trialEndDate.getDate() + config.license.trialPeriodDays);

      const license: Partial<License> = {
        id: uuidv4(),
        companyId,
        planType: plan.type as any,
        maxEmployees: plan.maxEmployees,
        features: plan.features,
        status: 'trial',
        startDate: new Date(),
        endDate: trialEndDate,
        trialEndDate,
        stripeCustomerId,
        monthlyPrice: plan.monthlyPrice,
        currency: plan.currency,
        autoRenew: true,
        createdAt: new Date(),
        updatedAt: new Date()
      };

      await this.db('licenses').insert(license);
      licenseLogger.info(`License created for company ${companyId} with plan ${planType}`);

      return license as License;
    } catch (error) {
      licenseLogger.error('Failed to create license:', error);
      throw error;
    }
  }

  // Get license by company ID
  public async getLicenseByCompanyId(companyId: string): Promise<License | null> {
    try {
      const license = await this.db('licenses')
        .where({ companyId })
        .first();

      return license || null;
    } catch (error) {
      licenseLogger.error('Failed to get license:', error);
      throw error;
    }
  }

  // Update license
  public async updateLicense(licenseId: string, updates: Partial<License>): Promise<License> {
    try {
      updates.updatedAt = new Date();
      
      await this.db('licenses')
        .where({ id: licenseId })
        .update(updates);

      const updatedLicense = await this.db('licenses')
        .where({ id: licenseId })
        .first();

      licenseLogger.info(`License ${licenseId} updated successfully`);
      return updatedLicense;
    } catch (error) {
      licenseLogger.error('Failed to update license:', error);
      throw error;
    }
  }

  // Check if company has access to a feature
  public async hasFeatureAccess(companyId: string, feature: string): Promise<boolean> {
    try {
      const license = await this.getLicenseByCompanyId(companyId);
      if (!license || license.status !== 'active') {
        return false;
      }

      return license.features.includes(feature);
    } catch (error) {
      licenseLogger.error('Failed to check feature access:', error);
      return false;
    }
  }

  // Check if company can add more employees
  public async canAddEmployee(companyId: string): Promise<boolean> {
    try {
      const license = await this.getLicenseByCompanyId(companyId);
      if (!license || license.status !== 'active') {
        return false;
      }

      // Get current employee count
      const employeeCount = await this.db('employees')
        .where({ companyId })
        .count('* as count')
        .first();

      const currentCount = parseInt(employeeCount.count);
      
      // Unlimited employees for enterprise plan
      if (license.maxEmployees === -1) {
        return true;
      }

      return currentCount < license.maxEmployees;
    } catch (error) {
      licenseLogger.error('Failed to check employee limit:', error);
      return false;
    }
  }

  // Upgrade license
  public async upgradeLicense(licenseId: string, newPlanType: string): Promise<License> {
    try {
      const plan = this.licensePlans[newPlanType];
      if (!plan) {
        throw new Error(`Invalid plan type: ${newPlanType}`);
      }

      const updates = {
        planType: plan.type,
        maxEmployees: plan.maxEmployees,
        features: plan.features,
        monthlyPrice: plan.monthlyPrice,
        updatedAt: new Date()
      };

      const updatedLicense = await this.updateLicense(licenseId, updates);
      licenseLogger.info(`License ${licenseId} upgraded to ${newPlanType}`);

      return updatedLicense;
    } catch (error) {
      licenseLogger.error('Failed to upgrade license:', error);
      throw error;
    }
  }

  // Cancel license
  public async cancelLicense(licenseId: string): Promise<void> {
    try {
      await this.updateLicense(licenseId, {
        status: 'suspended',
        autoRenew: false
      });

      // Cancel Stripe subscription if exists
      const license = await this.db('licenses').where({ id: licenseId }).first();
      if (license.stripeSubscriptionId) {
        await stripe.subscriptions.cancel(license.stripeSubscriptionId);
      }

      licenseLogger.info(`License ${licenseId} cancelled successfully`);
    } catch (error) {
      licenseLogger.error('Failed to cancel license:', error);
      throw error;
    }
  }

  // Record usage
  public async recordUsage(companyId: string, employeeCount: number, featureUsage: Record<string, number>): Promise<void> {
    try {
      const license = await this.getLicenseByCompanyId(companyId);
      if (!license) {
        throw new Error('No license found for company');
      }

      const usage: Partial<LicenseUsage> = {
        id: uuidv4(),
        licenseId: license.id,
        companyId,
        employeeCount,
        featureUsage,
        date: new Date(),
        createdAt: new Date()
      };

      await this.db('license_usage').insert(usage);
    } catch (error) {
      licenseLogger.error('Failed to record usage:', error);
      throw error;
    }
  }

  // Get usage analytics
  public async getUsageAnalytics(companyId: string, startDate: Date, endDate: Date): Promise<any> {
    try {
      const usage = await this.db('license_usage')
        .where({ companyId })
        .whereBetween('date', [startDate, endDate])
        .orderBy('date', 'asc');

      return {
        totalRecords: usage.length,
        averageEmployeeCount: usage.reduce((sum: number, record: any) => sum + record.employeeCount, 0) / usage.length,
        peakEmployeeCount: Math.max(...usage.map((record: any) => record.employeeCount)),
        featureUsage: this.aggregateFeatureUsage(usage)
      };
    } catch (error) {
      licenseLogger.error('Failed to get usage analytics:', error);
      throw error;
    }
  }

  // Start license monitoring
  private startLicenseMonitoring(): void {
    setInterval(async () => {
      try {
        await this.checkExpiredLicenses();
        await this.checkTrialExpirations();
        await this.processAutoRenewals();
      } catch (error) {
        licenseLogger.error('License monitoring error:', error);
      }
    }, config.license.checkInterval);
  }

  // Check for expired licenses
  private async checkExpiredLicenses(): Promise<void> {
    try {
      const expiredLicenses = await this.db('licenses')
        .where('endDate', '<', new Date())
        .where('status', 'active');

      for (const license of expiredLicenses) {
        await this.updateLicense(license.id, { status: 'expired' });
        licenseLogger.warn(`License ${license.id} expired for company ${license.companyId}`);
      }
    } catch (error) {
      licenseLogger.error('Failed to check expired licenses:', error);
    }
  }

  // Check trial expirations
  private async checkTrialExpirations(): Promise<void> {
    try {
      const expiredTrials = await this.db('licenses')
        .where('trialEndDate', '<', new Date())
        .where('status', 'trial');

      for (const license of expiredTrials) {
        await this.updateLicense(license.id, { status: 'expired' });
        licenseLogger.warn(`Trial expired for license ${license.id}`);
      }
    } catch (error) {
      licenseLogger.error('Failed to check trial expirations:', error);
    }
  }

  // Process auto renewals
  private async processAutoRenewals(): Promise<void> {
    try {
      const renewals = await this.db('licenses')
        .where('autoRenew', true)
        .where('status', 'active')
        .where('endDate', '<=', new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)); // 7 days from now

      for (const license of renewals) {
        await this.processRenewal(license);
      }
    } catch (error) {
      licenseLogger.error('Failed to process auto renewals:', error);
    }
  }

  // Process individual renewal
  private async processRenewal(license: License): Promise<void> {
    try {
      if (license.stripeSubscriptionId) {
        // Handle Stripe subscription renewal
        const subscription = await stripe.subscriptions.retrieve(license.stripeSubscriptionId);
        if (subscription.status === 'active') {
          const newEndDate = new Date();
          newEndDate.setMonth(newEndDate.getMonth() + 1);
          
          await this.updateLicense(license.id, { endDate: newEndDate });
          licenseLogger.info(`License ${license.id} renewed successfully`);
        }
      }
    } catch (error) {
      licenseLogger.error(`Failed to process renewal for license ${license.id}:`, error);
    }
  }

  // Aggregate feature usage
  private aggregateFeatureUsage(usage: any[]): Record<string, number> {
    const aggregated: Record<string, number> = {};
    
    usage.forEach(record => {
      Object.entries(record.featureUsage).forEach(([feature, count]) => {
        aggregated[feature] = (aggregated[feature] || 0) + (count as number);
      });
    });

    return aggregated;
  }

  // Get available plans
  public getAvailablePlans(): LicensePlan[] {
    return Object.values(this.licensePlans);
  }

  // Get plan by type
  public getPlanByType(planType: string): LicensePlan | null {
    return this.licensePlans[planType] || null;
  }
}

// Export singleton instance
export const LicenseService = LicenseService.getInstance();

