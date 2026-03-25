const validators = {
  required: (val) => !!val && val.trim().length > 0,
  email: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
  phone: (val) => /^\+?[\d\s\-()]{10,}$/.test(val),
  date: (val) => !isNaN(Date.parse(val)),
  caseNumber: (val) => /^\d{4}-[A-Z]{2}-\d{4,}$/.test(val),
};
function validateField(value, rules) {
  const errors = [];
  for (const rule of rules) {
    if (validators[rule] && !validators[rule](value)) errors.push(`Failed: ${rule}`);
  }
  return { valid: errors.length === 0, errors };
}
module.exports = { validateField, validators };
