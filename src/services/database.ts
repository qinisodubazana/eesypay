import knex, { Knex } from 'knex';
import { config } from '@/config';
import { logger, databaseLogger } from '@/utils/logger';

class DatabaseService {
  private static instance: DatabaseService;
  private knexInstance: Knex | null = null;

  private constructor() {}

  public static getInstance(): DatabaseService {
    if (!DatabaseService.instance) {
      DatabaseService.instance = new DatabaseService();
    }
    return DatabaseService.instance;
  }

  public async initialize(): Promise<void> {
    try {
      databaseLogger.info('Initializing database connection...');

      this.knexInstance = knex({
        client: 'postgresql',
        connection: {
          host: config.database.host,
          port: config.database.port,
          user: config.database.user,
          password: config.database.password,
          database: config.database.name,
          ssl: config.database.ssl ? { rejectUnauthorized: false } : false,
        },
        pool: {
          min: config.database.pool.min,
          max: config.database.pool.max,
          acquireTimeoutMillis: 30000,
          createTimeoutMillis: 30000,
          destroyTimeoutMillis: 5000,
          idleTimeoutMillis: 30000,
          reapIntervalMillis: 1000,
          createRetryIntervalMillis: 100,
        },
        migrations: {
          directory: './database/migrations',
          tableName: 'knex_migrations',
        },
        seeds: {
          directory: './database/seeds',
        },
        debug: config.development.debug,
        log: {
          warn(message: string) {
            databaseLogger.warn(message);
          },
          error(message: string) {
            databaseLogger.error(message);
          },
          deprecate(message: string) {
            databaseLogger.warn(`Deprecation: ${message}`);
          },
          debug(message: string) {
            databaseLogger.debug(message);
          },
        },
      });

      // Test the connection
      await this.knexInstance.raw('SELECT 1');
      databaseLogger.info('Database connection established successfully');

      // Run migrations
      await this.runMigrations();
      
      // Run seeds in development
      if (config.nodeEnv === 'development') {
        await this.runSeeds();
      }

    } catch (error) {
      databaseLogger.error('Failed to initialize database:', error);
      throw error;
    }
  }

  public getKnex(): Knex {
    if (!this.knexInstance) {
      throw new Error('Database not initialized. Call initialize() first.');
    }
    return this.knexInstance;
  }

  public async runMigrations(): Promise<void> {
    try {
      databaseLogger.info('Running database migrations...');
      await this.knexInstance!.migrate.latest();
      databaseLogger.info('Database migrations completed successfully');
    } catch (error) {
      databaseLogger.error('Failed to run migrations:', error);
      throw error;
    }
  }

  public async runSeeds(): Promise<void> {
    try {
      databaseLogger.info('Running database seeds...');
      await this.knexInstance!.seed.run();
      databaseLogger.info('Database seeds completed successfully');
    } catch (error) {
      databaseLogger.error('Failed to run seeds:', error);
      throw error;
    }
  }

  public async rollbackMigrations(): Promise<void> {
    try {
      databaseLogger.info('Rolling back database migrations...');
      await this.knexInstance!.migrate.rollback();
      databaseLogger.info('Database migrations rolled back successfully');
    } catch (error) {
      databaseLogger.error('Failed to rollback migrations:', error);
      throw error;
    }
  }

  public async close(): Promise<void> {
    try {
      if (this.knexInstance) {
        await this.knexInstance.destroy();
        this.knexInstance = null;
        databaseLogger.info('Database connection closed successfully');
      }
    } catch (error) {
      databaseLogger.error('Error closing database connection:', error);
      throw error;
    }
  }

  // Transaction helper
  public async transaction<T>(callback: (trx: Knex.Transaction) => Promise<T>): Promise<T> {
    if (!this.knexInstance) {
      throw new Error('Database not initialized');
    }

    return await this.knexInstance.transaction(callback);
  }

  // Health check
  public async healthCheck(): Promise<boolean> {
    try {
      if (!this.knexInstance) {
        return false;
      }
      await this.knexInstance.raw('SELECT 1');
      return true;
    } catch (error) {
      databaseLogger.error('Database health check failed:', error);
      return false;
    }
  }

  // Get database statistics
  public async getStats(): Promise<any> {
    try {
      if (!this.knexInstance) {
        throw new Error('Database not initialized');
      }

      const stats = await this.knexInstance.raw(`
        SELECT 
          schemaname,
          tablename,
          attname,
          n_distinct,
          correlation
        FROM pg_stats 
        WHERE schemaname = 'public'
        ORDER BY tablename, attname
      `);

      return stats.rows;
    } catch (error) {
      databaseLogger.error('Failed to get database stats:', error);
      throw error;
    }
  }

  // Backup database (development only)
  public async backup(): Promise<string> {
    if (config.nodeEnv !== 'development') {
      throw new Error('Database backup is only available in development mode');
    }

    try {
      const { exec } = require('child_process');
      const util = require('util');
      const execAsync = util.promisify(exec);

      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const backupPath = `./backups/backup-${timestamp}.sql`;

      const command = `PGPASSWORD=${config.database.password} pg_dump -h ${config.database.host} -p ${config.database.port} -U ${config.database.user} -d ${config.database.name} > ${backupPath}`;

      await execAsync(command);
      databaseLogger.info(`Database backup created: ${backupPath}`);
      return backupPath;
    } catch (error) {
      databaseLogger.error('Failed to create database backup:', error);
      throw error;
    }
  }
}

// Export singleton instance
export const DatabaseService = DatabaseService.getInstance();

