const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');
router.get('/templates', (req, res) => {
  const templatesDir = path.join(__dirname, '../templates/missouri');
  const files = fs.readdirSync(templatesDir).filter(f => f.endsWith('.json'));
  const templates = files.map(f => JSON.parse(fs.readFileSync(path.join(templatesDir, f), 'utf-8')));
  res.json(templates);
});
router.get('/templates/:id', (req, res) => {
  const templatesDir = path.join(__dirname, '../templates/missouri');
  const files = fs.readdirSync(templatesDir).filter(f => f.endsWith('.json'));
  for (const f of files) {
    const tmpl = JSON.parse(fs.readFileSync(path.join(templatesDir, f), 'utf-8'));
    if (tmpl.id === req.params.id) return res.json(tmpl);
  }
  res.status(404).json({ error: 'Template not found' });
});
module.exports = router;
