import app from './app.js';
import logger from './utils/logger.js';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
  logger.info(`Servidor iniciado com sucesso`, {
    port: PORT,
    environment: process.env.NODE_ENV || 'development',
    version: process.env.APP_VERSION || '1.0',
  });

  logger.info('Configuração:', {
    outputDir: process.env.PDF_OUTPUT_DIR || path.join(__dirname, '../../output'),
    logsDir: process.env.LOGS_DIR || path.join(__dirname, '../../logs'),
  });

  console.log(`
╔════════════════════════════════════════════════════════════╗
║                                                            ║
║                                                            ║
║   📊 Sistema de Geração de Relatórios PDF                  ║
║                                                            ║
║   ✅ Servidor rodando em: http://localhost:${PORT}         ║
║                                                            ║
╚════════════════════════════════════════════════════════════╝
  `);
});

// Graceful shutdown
const gracefulShutdown = (signal: any) => {
  logger.info(`${signal} recebido. Encerrando servidor gracefully...`);

  server.close(() => {
    logger.info('Servidor encerrado com sucesso');
    process.exit(0);
  });

  // Forçar encerramento após 10 segundos
  setTimeout(() => {
    logger.error('Não foi possível encerrar o servidor gracefully, forçando saída');
    process.exit(1);
  }, 10000);
};

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));

export default server;