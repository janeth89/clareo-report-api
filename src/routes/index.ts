import express from 'express';
import relatorioController from '../controllers/relatorioController.js';

const router = express.Router();

/**
 * @route   POST /api/relatorios/generate
 * @desc    Genera un nuevo relatório em PDF
 * @access  Public
 */
router.post('/generate-pdf', relatorioController.generatePDFBase64.bind(relatorioController));

/**
 * @route   GET /api/health
 * @desc    Health check do servidor
 * @access  Public
 */
router.get('/health', relatorioController.healthCheck.bind(relatorioController));

export default router;
