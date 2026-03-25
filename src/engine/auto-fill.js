class AutoFill {
  constructor() { this.profile = {}; }
  setProfile(data) { this.profile = { ...this.profile, ...data }; }
  fillFields(fields) { return fields.map(f => ({ ...f, value: this.profile[f.key] || f.value || '' })); }
  mapFieldsToTemplate(templateFields) { const result = {}; templateFields.forEach(f => { if (this.profile[f]) result[f] = this.profile[f]; }); return result; }
}
module.exports = { AutoFill };
