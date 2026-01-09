export function addSection(doc: PDFKit.PDFDocument, title: string) {
    // Salto de línea si no estamos al principio de la página
    if (doc.y > doc.page.margins.top) {
        doc.moveDown(2);
    }

    doc.fontSize(14).font('Helvetica-Bold').fillColor("#003366").text(title, { align: 'left' });
    doc.moveDown(0.5);
    doc
      .strokeColor("#cccccc")
      .lineWidth(1)
      .moveTo(50, doc.y)
      .lineTo(545, doc.y)
      .stroke();
    doc.moveDown(0.5);
}