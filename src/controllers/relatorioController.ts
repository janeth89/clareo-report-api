import { Request, Response } from 'express';
//import pdfGenerator from '../services/pdfGenerator.js';

import logger from '../utils/logger.js';

class RelatorioController {
  /**
   * Genera un nuevo relatório en PDF y retorna su contenido en base64
   * @param {Request} req - Express request
   * @param {Response} res - Express response
   */
  async generatePDFBase64(req: Request, res: Response): Promise<Response> {
    try {
      logger.info('Request received to generate PDF with base64 response', {
        ip: req.ip,
        body: { cnpj: req.body.cnpj },
      });  

        return res.status(200).json({
          success: true,
          message: 'OK Hello world',
        });
      } catch (error) {
        return res.status(400).json({
          success: false,
          message: 'Error generating PDF',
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
        version: process.env.APP_VERSION || '1.0',
      },
    });
  }
}

export default new RelatorioController();
