import express, { Express, Request, Response, ErrorRequestHandler } from 'express';
import helmet from 'helmet';
import cors from 'cors';
import compression from 'compression';
import rateLimit from 'express-rate-limit';

import logger from './utils/logger.js';
import routes from './routes/index.js';

import {
  errorHandler,
  notFoundHandler,
  requestLogger,
} from './middlewares/errorHandler.js';

const app = express();

// ============================================
// MIDDLEWARES DE SEGURIDAD
// ============================================

// Helmet - Protección de headers HTTP
app.use(helmet());

// CORS - Configuración de origen cruzado
app.use(cors({
    origin: process.env.CORS_ORIGIN || '*',
    credentials: true,
  }));

// Rate Limiting - Limitación de peticiones
const limiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000', 10),
  max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '100', 10),
  message: {
    success: false,
    message: 'Muitas requisições deste IP, por favor tente novamente mais tarde.',
  },
  standardHeaders: true,
  legacyHeaders: false,
});

app.use('/api/', limiter);

// ============================================
// MIDDLEWARES DE PARSEO Y COMPRESIÓN
// ============================================

// Body parser - Leitura de JSON
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Compression - Compressão de respostas
app.use(compression());

// Request Logger
app.use(requestLogger);

// ============================================
// RUTAS
// ============================================

// Ruta raíz
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'API de Geração de Relatórios PDF',
    version: process.env.APP_VERSION || '1.0',
    endpoints: {
      health: '/api/health',
      generate: 'POST /api/relatorios/generate',
      list: 'GET /api/relatorios/list',
      download: 'GET /api/relatorios/download/:filename',
      downloadBase64: 'POST /api/relatorios/generate-base64',
    },
    documentation: 'https://github.com/seu-usuario/relatorio-pdf-generator',
  });
});

// Rutas de la API
app.use('/api/relatorios', routes);
app.use('/api', routes);

// ============================================
// MANEJO DE ERRORES
// ============================================

// 404 Handler
app.use(notFoundHandler);

// Error Handler Global
app.use(errorHandler);

// ============================================
// MANEJO DE ERRORES NO CAPTURADOS
// ============================================

process.on('unhandledRejection', (reason, promise) => {
  logger.error('Unhandled Rejection', {
    reason,
    promise,
  });
});

process.on('uncaughtException', (error) => {
  logger.error('Uncaught Exception', {
    error: error.message,
    stack: error.stack,
  });
  process.exit(1);
});

export default app;
