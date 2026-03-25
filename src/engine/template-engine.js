const Handlebars = require('handlebars');
class TemplateEngine {
  constructor() { this.templates = new Map(); }
  loadTemplate(name, source) { this.templates.set(name, Handlebars.compile(source)); }
  fillTemplate(name, data) { const tmpl = this.templates.get(name); if (!tmpl) throw new Error(`Template ${name} not found`); return tmpl(data); }
  renderToHTML(name, data) { return `<!DOCTYPE html><html><body>${this.fillTemplate(name, data)}</body></html>`; }
}
module.exports = { TemplateEngine };
