const express = require('express');
const { PDFGenerator } = require('../engine/pdf-generator');
const router = express.Router();
const pdf = new PDFGenerator();
router.post('/generate', async (req, res) => {
  const { templateId, data, format } = req.body;
  if (!templateId || !data) return res.status(400).json({ error: 'templateId and data required' });
  const content = Object.entries(data).map(([k, v]) => `${k}: ${v}`).join('\n');
  const bytes = await pdf.generate(content, { header: `Document: ${templateId}` });
  res.setHeader('Content-Type', 'application/pdf');
  res.send(Buffer.from(bytes));
});
module.exports = router;
