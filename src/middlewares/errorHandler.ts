import express, { Express, Request, Response, ErrorRequestHandler } from 'express';
import logger from '../utils/logger.js';

/**
 * Middleware para manejar errores globales
 */
export const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
  logger.error('Unhandled error', {
    error: err.message,
    stack: err.stack,
    url: req.url,
    method: req.method,
    ip: req.ip,
  });

  const statusCode = err.statusCode || 500;
  const message = err.message || 'Erro interno do servidor';

  res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === 'development' && {
      error: err.message,
      stack: err.stack,
    }),
  });
};

/**
 * Middleware para rutas no encontradas
 */
export const notFoundHandler: express.RequestHandler = (req, res) => {
  logger.warn('Route not found', {
    url: req.url,
    method: req.method,
    ip: req.ip,
  });

  res.status(404).json({
    success: false,
    message: 'Rota não encontrada',
    path: req.url,
  });
};

/**
 * Middleware para request logging
 */
export const requestLogger: express.RequestHandler= (req, res, next) => {
  const start = Date.now();

  res.on('finish', () => {
    const duration = Date.now() - start;
    logger.info('HTTP Request', {
      method: req.method,
      url: req.url,
      status: res.statusCode,
      duration: `${duration}ms`,
      ip: req.ip,
      userAgent: req.get('user-agent'),
    });
  });

  next();
};

export default {
  errorHandler,
  notFoundHandler,
  requestLogger,
};
