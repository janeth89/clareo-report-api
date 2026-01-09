import app from './app.js';
import config from "./config/index.js";
import logger from './utils/logger.js';

const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
  logger.info(`Servidor iniciado com sucesso`, {
    port: PORT,
    environment: config.nodeEnv,
    version: config.app.version,
  });

  logger.info('Configuração:', {
    outputDir: config.paths.output,
    logsDir: config.paths.logs,
  });

  console.log(`
╔════════════════════════════════════════════════════════════╗
║                                                            ║
║    📊 Sistema de Geração de Relatórios PDF                 ║
║                                                            ║
║    ✅ Servidor rodando em: http://localhost:${PORT}        ║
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