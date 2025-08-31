import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

export const config = {
  // Application
  nodeEnv: process.env['NODE_ENV'] || 'development',
  port: parseInt(process.env['PORT'] || '3000', 10),
  apiPort: parseInt(process.env['API_PORT'] || '3001', 10),

  // Database
  database: {
    url: process.env['DATABASE_URL'] || 'postgresql://cloudpay_user:cloudpay_password@localhost:5432/cloudpay_pro',
    host: process.env['DB_HOST'] || 'localhost',
    port: parseInt(process.env['DB_PORT'] || '5432', 10),
    name: process.env['DB_NAME'] || 'cloudpay_pro',
    user: process.env['DB_USER'] || 'cloudpay_user',
    password: process.env['DB_PASSWORD'] || 'cloudpay_password',
    ssl: process.env['NODE_ENV'] === 'production',
    pool: {
      min: parseInt(process.env['DB_POOL_MIN'] || '2', 10),
      max: parseInt(process.env['DB_POOL_MAX'] || '10', 10),
    }
  },

  // Redis
  redis: {
    url: process.env['REDIS_URL'] || 'redis://localhost:6379',
    host: process.env['REDIS_HOST'] || 'localhost',
    port: parseInt(process.env['REDIS_PORT'] || '6379', 10),
    password: process.env['REDIS_PASSWORD'] || undefined,
    db: parseInt(process.env['REDIS_DB'] || '0', 10),
  },

  // JWT
  jwt: {
    secret: process.env['JWT_SECRET'] || 'your-super-secret-jwt-key-change-in-production',
    expiresIn: process.env['JWT_EXPIRES_IN'] || '24h',
    refreshExpiresIn: process.env['JWT_REFRESH_EXPIRES_IN'] || '7d',
  },

  // Email
  email: {
    host: process.env['SMTP_HOST'] || 'smtp.gmail.com',
    port: parseInt(process.env['SMTP_PORT'] || '587', 10),
    user: process.env['SMTP_USER'] || '',
    password: process.env['SMTP_PASSWORD'] || '',
    from: process.env['EMAIL_FROM'] || 'noreply@cloudpaypro.com',
    secure: process.env['SMTP_SECURE'] === 'true',
  },

  // SMS (Twilio)
  sms: {
    accountSid: process.env['TWILIO_ACCOUNT_SID'] || '',
    authToken: process.env['TWILIO_AUTH_TOKEN'] || '',
    phoneNumber: process.env['TWILIO_PHONE_NUMBER'] || '',
  },

  // Payment (Stripe)
  stripe: {
    secretKey: process.env['STRIPE_SECRET_KEY'] || '',
    publishableKey: process.env['STRIPE_PUBLISHABLE_KEY'] || '',
    webhookSecret: process.env['STRIPE_WEBHOOK_SECRET'] || '',
  },

  // AI Services
  ai: {
    openaiApiKey: process.env['OPENAI_API_KEY'] || '',
    openaiModel: process.env['OPENAI_MODEL'] || 'gpt-4',
    tensorflowModelPath: process.env['TENSORFLOW_MODEL_PATH'] || './models/payroll-optimization',
  },

  // File Storage
  storage: {
    aws: {
      accessKeyId: process.env['AWS_ACCESS_KEY_ID'] || '',
      secretAccessKey: process.env['AWS_SECRET_ACCESS_KEY'] || '',
      region: process.env['AWS_REGION'] || 'us-east-1',
      bucket: process.env['AWS_S3_BUCKET'] || 'cloudpay-pro-documents',
    },
    google: {
      projectId: process.env['GOOGLE_CLOUD_PROJECT_ID'] || '',
      bucket: process.env['GOOGLE_CLOUD_STORAGE_BUCKET'] || 'cloudpay-pro-documents',
    }
  },

  // Monitoring
  monitoring: {
    logLevel: process.env['LOG_LEVEL'] || 'info',
    sentryDsn: process.env['SENTRY_DSN'] || '',
    newRelicKey: process.env['NEW_RELIC_LICENSE_KEY'] || '',
  },

  // Security
  security: {
    bcryptRounds: parseInt(process.env['BCRYPT_ROUNDS'] || '12', 10),
    rateLimitWindowMs: parseInt(process.env['RATE_LIMIT_WINDOW_MS'] || '900000', 10),
    rateLimitMaxRequests: parseInt(process.env['RATE_LIMIT_MAX_REQUESTS'] || '100', 10),
    corsOrigin: process.env['CORS_ORIGIN'] || 'http://localhost:3000',
  },

  // License Management
  license: {
    checkInterval: parseInt(process.env['LICENSE_CHECK_INTERVAL'] || '3600000', 10),
    trialPeriodDays: parseInt(process.env['TRIAL_PERIOD_DAYS'] || '30', 10),
    maxEmployeesStarter: parseInt(process.env['MAX_EMPLOYEES_STARTER'] || '50', 10),
    maxEmployeesProfessional: parseInt(process.env['MAX_EMPLOYEES_PROFESSIONAL'] || '500', 10),
  },

  // Payroll Configuration
  payroll: {
    defaultCurrency: process.env['DEFAULT_CURRENCY'] || 'USD',
    defaultTimezone: process.env['DEFAULT_TIMEZONE'] || 'UTC',
    processingDay: parseInt(process.env['PAYROLL_PROCESSING_DAY'] || '25', 10),
    paymentDay: parseInt(process.env['PAYROLL_PAYMENT_DAY'] || '1', 10),
  },

  // Compliance
  compliance: {
    taxApiEndpoint: process.env['TAX_API_ENDPOINT'] || 'https://api.taxservice.com',
    checkInterval: parseInt(process.env['COMPLIANCE_CHECK_INTERVAL'] || '86400000', 10),
  },

  // Development
  development: {
    debug: process.env['DEBUG'] === 'true',
    enableSwagger: process.env['ENABLE_SWAGGER'] === 'true',
    enableGraphiQL: process.env['ENABLE_GRAPHIQL'] === 'true',
  }
};

// Type definitions for configuration
export interface Config {
  nodeEnv: string;
  port: number;
  apiPort: number;
  database: {
    url: string;
    host: string;
    port: number;
    name: string;
    user: string;
    password: string;
    ssl: boolean;
    pool: {
      min: number;
      max: number;
    };
  };
  redis: {
    url: string;
    host: string;
    port: number;
    password?: string;
    db: number;
  };
  jwt: {
    secret: string;
    expiresIn: string;
    refreshExpiresIn: string;
  };
  email: {
    host: string;
    port: number;
    user: string;
    password: string;
    from: string;
    secure: boolean;
  };
  sms: {
    accountSid: string;
    authToken: string;
    phoneNumber: string;
  };
  stripe: {
    secretKey: string;
    publishableKey: string;
    webhookSecret: string;
  };
  ai: {
    openaiApiKey: string;
    openaiModel: string;
    tensorflowModelPath: string;
  };
  storage: {
    aws: {
      accessKeyId: string;
      secretAccessKey: string;
      region: string;
      bucket: string;
    };
    google: {
      projectId: string;
      bucket: string;
    };
  };
  monitoring: {
    logLevel: string;
    sentryDsn: string;
    newRelicKey: string;
  };
  security: {
    bcryptRounds: number;
    rateLimitWindowMs: number;
    rateLimitMaxRequests: number;
    corsOrigin: string;
  };
  license: {
    checkInterval: number;
    trialPeriodDays: number;
    maxEmployeesStarter: number;
    maxEmployeesProfessional: number;
  };
  payroll: {
    defaultCurrency: string;
    defaultTimezone: string;
    processingDay: number;
    paymentDay: number;
  };
  compliance: {
    taxApiEndpoint: string;
    checkInterval: number;
  };
  development: {
    debug: boolean;
    enableSwagger: boolean;
    enableGraphiQL: boolean;
  };
}

export default config;

