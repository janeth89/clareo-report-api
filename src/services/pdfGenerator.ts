import config from "../config/index.js";
import PDFDocument from "pdfkit";
import fs from "node:fs";
import path from "node:path";
import logger from "../utils/logger.js";
import { DueDiligenceAnalysis } from "../models/due-diligence-analysis.type.js";
import dueDiligenceAnlysisData from "./dueDiligenceAnlysisData.js";

class PDFGeneratorService {
  async generateRelatorioBase64(data: {
    dueDiligenceAnalysis: DueDiligenceAnalysis[]
  }) {
    const { dueDiligenceAnalysis } = data;
    return new Promise((resolve, reject) => {
      try {
        const chunks: any[] = [];
        const doc = new PDFDocument({
          size: config.pdf.pageSize,
          margins: config.pdf.margins,
          bufferPages: true,
          info: {
            Title: "PDF Relatorio",
            Author: config.app.name,
            Creator: config.app.name,
          },
        });

        doc.on("data", (chunk: any) => chunks.push(chunk));
        doc.on("end", () => {
          const pdfBuffer = Buffer.concat(chunks);
          const base64String = pdfBuffer.toString("base64");
          resolve({
            base64: base64String,
            filename: "relatorio.pdf",
          });
        });

        this.addHeader(doc);

        dueDiligenceAnlysisData.writePdf({ doc, dueDiligenceAnalysis });

        this.addFooters(doc);
        doc.end();
      } catch (error) {
        reject(error);
      }
    });
  }

  addHeader(doc: PDFKit.PDFDocument) {
    const logoPath = path.join(config.paths.assets, "images", "logo.jpg");
    const logoExists = fs.existsSync(logoPath);
    
    if (logoExists) {
      try {
        // Header para la primera página
        doc.image(logoPath, 250, 50, { width: 100 });
        // Header para las páginas siguientes
        doc.on('pageAdded', () => {
          // Dibuja el logo en la nueva página
          doc.image(logoPath, 250, 50, { width: 100 });
          // Mueve el cursor hacia abajo para que el contenido no se superponga al header
          doc.y = 70;
          doc.moveDown(2);
        });
      } catch (err: any) {
        logger.warn("No se pudo dibujar el logo en el PDF: " + err.message);
      }
    } else {
      logger.warn("Logo no encontrado en: " + logoPath);
    }

    // Título principal en la primera página
    doc.y = 70; // Posición fija para el título para no depender del logo
    doc.moveDown(2);
    doc
      .fontSize(18)
      .font("Helvetica-Bold")
      .fillColor("#003366")
      .text("RELATÓRIO DE DUE DILIGENCE EMPRESARIAL", { align: "center" });

    doc.moveDown(0.5);

    // Subtítulo
    doc
      .fontSize(12)
      .font("Helvetica")
      .fillColor("#003366")
      .text("Transformando Due Diligence em Decisão Estratégica", {
        align: "center",
      });

    doc.moveDown(1);

    // Linha separadora
    doc
      .strokeColor("#484848")
      .lineWidth(1.5)
      .moveTo(50, doc.y)
      .lineTo(545, doc.y)
      .stroke();

  }

  addFooters(doc: PDFKit.PDFDocument) {
    const pageCount = doc.bufferedPageRange().count;
    for (let i = 0; i < pageCount; i++) {
      doc.switchToPage(i);

      // Guardar el estado actual (posición Y, fuente, color, etc.)
      doc.save();

      const pageNumber = i + 1;
      const footerText = `Gerado em ${new Date().toLocaleDateString("pt-BR")} | Página ${pageNumber}`;
      const bottom = doc.page.margins.bottom;

      doc.y = doc.page.height - bottom + 10;

      doc
        .fontSize(8)
        .font("Helvetica")
        .text(footerText, 50, doc.y, { align: "center", lineBreak: false });
      
      // Restaurar el estado para no afectar el contenido principal
      doc.restore();
    }
  }

  formatCurrency(value: number) {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value);
  }
}

export default new PDFGeneratorService();
