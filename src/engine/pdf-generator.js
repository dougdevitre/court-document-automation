const { PDFDocument, StandardFonts } = require('pdf-lib');
class PDFGenerator {
  async generate(content, options = {}) {
    const doc = await PDFDocument.create();
    const font = await doc.embedFont(StandardFonts.TimesRoman);
    const page = doc.addPage([612, 792]);
    const { width, height } = page.getSize();
    if (options.header) page.drawText(options.header, { x: 50, y: height - 50, size: 16, font });
    page.drawText(content, { x: 50, y: height - 100, size: 12, font, maxWidth: width - 100 });
    if (options.footer) page.drawText(options.footer, { x: 50, y: 30, size: 8, font });
    return await doc.save();
  }
}
module.exports = { PDFGenerator };
