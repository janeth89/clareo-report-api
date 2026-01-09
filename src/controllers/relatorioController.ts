import { Request, Response } from 'express';
import config from "../config/index.js";
import pdfGenerator from '../services/pdfGenerator.js';

import logger from '../utils/logger.js';
import pdfData from '../services/pdfData.js';

class RelatorioController {
  /**
   * Genera un nuevo relatório en PDF y retorna su contenido en base64
   * @param {Request} req - Express request
   * @param {Response} res - Express response
   */
  async generatePDFBase64(req: Request, res: Response): Promise<void> {
    try {
      logger.info('Request received to generate PDF with base64 response', {
        ip: req.ip,
        body: { token: req.body.token },
      });
    
      const [ dueDiligenceAnalysis ] = await Promise.all([
        pdfData.getDueDiligenceAnalysis({ token: req.body.token }),
      ]);

      const result = await pdfGenerator.generateRelatorioBase64({
        dueDiligenceAnalysis: dueDiligenceAnalysis!
      });
      res.json({ success: true, data: result });
    } catch (error: any) {
      logger.error("PDF Generation Error (External API Failure):", error);

      const errorMessage =
        error instanceof Error
          ? error.message
          : "An unknown or unhandled error occurred (non-Error object)";

      const clientMessage =
        error.response && error.response.status === 401
          ? "Error de autenticación con un servicio externo (401 Unauthorized)."
          : "Erro ao gerar PDF (Fallo en la obtención de datos)";

      res.status(500).json({
        success: false,
        message: clientMessage,
        error: errorMessage,
      });
    }
  }

      /**
   * Health check endpoint
   * @param {Request} req - Express request
   * @param {Response} res - Express response
   */
  async healthCheck(req: Request, res: Response) {
    return res.status(200).json({
      success: true,
      message: 'Servidor funcionando',
      data: {
        status: 'healthy',
        timestamp: new Date().toISOString(),
        version: config.app.version,
      },
    });
  }
}

export default new RelatorioController();
