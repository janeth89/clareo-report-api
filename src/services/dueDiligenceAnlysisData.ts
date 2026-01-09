import { DueDiligenceAnalysis, RiskMatrix } from '../models/due-diligence-analysis.type.js';
import { addSection } from '../utils/addSection.js';
import { addSeparator } from '../utils/addSeparator.js';

class DueDiligenceAnalysisDataService {
  writePdf(data: { doc: PDFKit.PDFDocument, dueDiligenceAnalysis: DueDiligenceAnalysis[] }): void {
    const { doc, dueDiligenceAnalysis } = data;

    addSection(doc, '1. ANÁLISE DE PROCESSOS');

    if (!dueDiligenceAnalysis || dueDiligenceAnalysis.length === 0) {
      doc.fillColor('#333333');
      doc.fontSize(10).font('Helvetica-Oblique').text('Não há análises de due diligence disponíveis.');
      return;
    }

    dueDiligenceAnalysis.forEach((analysis, index) => {
      // --- Encabezado del Análisis ---
      doc.fillColor('#003366').fontSize(12).font('Helvetica-Bold')
         .text(`Processo: ${analysis.processNumber || 'N/D'}`);
      
      doc.fillColor('#333333').fontSize(10).font('Helvetica');
      doc.moveDown(0.5);

      // --- Información General (Dos columnas visuales) ---
      this.renderRow(doc, 'Tipo:', analysis.processType, 'Status:', analysis.status);
      this.renderRow(doc, 'Autor:', analysis.plaintiff, 'Réu:', analysis.defendant);
      this.renderRow(doc, 'Valor da Causa:', analysis.claimValue, 'Urgência:', analysis.urgency);
      
      doc.moveDown(0.5);
      doc.font('Helvetica-Bold').text('Resumo do Caso: ', { continued: true });
      doc.font('Helvetica').text(analysis.summary || 'Sem resumo disponível.');

      doc.moveDown(0.5);
      // --- 1. Análisis Jurídico ---
      if (analysis.juridical) {
        this.renderSubSection(doc, 'Análise Jurídica');
        doc.moveDown(0.2);
        doc.font('Helvetica-Bold').text('Probabilidade de Êxito: ', { continued: true });
        this.setTextColorByProbability(doc, analysis.juridical.successProbability);
        doc.text(`${analysis.juridical.successProbability || 'N/D'}`);
        doc.moveDown(0.2);
        doc.fillColor('#333333').font('Helvetica-Bold').text('Opinião Legal: ', { continued: true });
        doc.font('Helvetica').text(analysis.juridical.legalOpinion || 'N/D');
      }

      doc.moveDown(0.5);
      // --- 2. Análisis Financiero ---
      if (analysis.financial) {
        this.renderSubSection(doc, 'Análise Financeira');
        doc.moveDown(0.2);
        doc.font('Helvetica-Bold').text('Valor Atualizado: ', { continued: true });
        doc.font('Helvetica').text(`${analysis.financial.updatedValue || 'N/D'} | `, { continued: true });
        doc.font('Helvetica-Bold').text('Desconto Recomendado: ', { continued: true });
        doc.font('Helvetica').text(`${analysis.financial.recommendedDiscount || 'N/D'}`);
      }

      doc.moveDown(0.5);
      // --- 3. Matriz de Riesgos ---
      if (analysis.risk?.riskMatrix && analysis.risk.riskMatrix.length > 0) {
        this.renderSubSection(doc, 'Matriz de Riscos');
        analysis.risk.riskMatrix.forEach((r: RiskMatrix) => {
          doc.moveDown(0.2);
          doc.font('Helvetica-Bold').text(`• ${r.type}: `, { continued: true });
          doc.font('Helvetica').text(`${r.description} (Impacto: ${r.impact} / Prob: ${r.probability})`);
        });
      }

      doc.moveDown(0.5);
      // --- 4. Recomendación Final (Destacada) ---
      if (analysis.finalRecommendation) {
        this.renderSubSection(doc, 'Conclusão e Recomendação');
        const score = Math.round(analysis.finalRecommendation.viabilityScore || 0);
        
        doc.moveDown(0.2);
        doc.font('Helvetica-Bold').fillColor('#003366').text(`SCORE DE VIABILIDADE: ${score}/100`);
        
        doc.moveDown(0.2);
        doc.fillColor('#333333').font('Helvetica-Bold').text('Parecer: ', { continued: true });
        doc.font('Helvetica').text(analysis.finalRecommendation.recommendation || 'N/D');
      }

      // Separador entre diferentes análisis de la lista
      if (index < dueDiligenceAnalysis.length - 1) {
        addSeparator(doc);
        doc.moveDown(1);
      }
    });
  }

  private renderRow(doc: PDFKit.PDFDocument, label1: string, val1: any, label2: string, val2: any) {
    doc.font('Helvetica-Bold').text(`${label1} `, { continued: true });
    doc.font('Helvetica').text(`${val1 || 'N/D'}   |   `, { continued: true });
    doc.font('Helvetica-Bold').text(`${label2} `, { continued: true });
    doc.font('Helvetica').text(`${val2 || 'N/D'}`);
    doc.moveDown(0.2);
  }

  private renderSubSection(doc: PDFKit.PDFDocument, title: string) {
    doc.moveDown(0.5);
    doc.font('Helvetica-Bold').fontSize(10).fillColor('#444444').text(title.toUpperCase());
    doc.fillColor('#333333').fontSize(9);
  }

  private setTextColorByProbability(doc: PDFKit.PDFDocument, prob?: string) {
    const p = prob?.toLowerCase() || '';
    if (p.includes('alta')) doc.fillColor('#006400');
    else if (p.includes('média') || p.includes('media')) doc.fillColor('#D2691E');
    else if (p.includes('baixa')) doc.fillColor('#B22222');
    else doc.fillColor('#333333');
  }
}

export default new DueDiligenceAnalysisDataService();
