export function addSeparator(doc: PDFKit.PDFDocument) {
    doc.moveDown(1);
    doc.strokeColor("#dddddd").lineWidth(0.5).moveTo(70, doc.y).lineTo(525, doc.y).stroke();
    doc.moveDown(1);
}