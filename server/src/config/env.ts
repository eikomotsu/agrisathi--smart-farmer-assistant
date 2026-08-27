import path from 'path';

export const ENV = {
  PORT: parseInt(process.env.PORT || '5000', 10),
  NODE_ENV: process.env.NODE_ENV || 'development',
  JWT_SECRET: process.env.JWT_SECRET || 'agrisathi_enterprise_jwt_secret_key_2025_secure_sign',
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '7d',
  CORS_ORIGINS: (process.env.CORS_ORIGINS || 'http://localhost:3000,http://localhost:5173,https://yashwanthnavari.github.io').split(','),
  DB_PATH: process.env.DB_PATH || path.resolve(process.cwd(), 'agrisathi.db'),
  GEMINI_API_KEY: process.env.GEMINI_API_KEY || process.env.API_KEY || '',
};
