// Migrated from index.js
import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

dotenv.config();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const config = {
  port: Number.parseInt(process.env.PORT || '3000', 10),
  nodeEnv: process.env.NODE_ENV || 'development',
  app: {
    name: process.env.APP_NAME || 'Clareo',
    version: process.env.APP_VERSION || '1.0',
  },
  paths: {
    output: process.env.PDF_OUTPUT_DIR || path.join(__dirname, '../../output'),
    logs: process.env.LOG_DIR || path.join(__dirname, '../../logs'),
    root: path.join(__dirname, '../..'),
    assets: process.env.ASSETS_PATH || path.join(__dirname, '../../public'),
  },
  pdf: {
    fontRegular: process.env.PDF_FONT_REGULAR || 'Helvetica',
    fontBold: process.env.PDF_FONT_BOLD || 'Helvetica-Bold',
    pageSize: 'A4',
    margins: {
      top: 50,
      bottom: 50,
      left: 50,
      right: 50,
    },
  },
  rateLimit: {
    windowMs: Number.parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000', 10),
    max: Number.parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '100', 10),
  },
  cors: {
    origin: process.env.CORS_ORIGIN || '*',
    credentials: true,
  },
  logging: {
    level: process.env.LOG_LEVEL || 'info',
  },
  api: {
    url: process.env.API_URL || 'https://clareo-api-dev.mosaicai.com.br/api/v1',
  },
};
export default config;
