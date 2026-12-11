const validateFields = (requiredFields) => (req, res, next) => {
  const missing = requiredFields.filter(
    (field) => req.body[field] === undefined || String(req.body[field]).trim() === ''
  );
  if (missing.length > 0) {
    return res.status(400).json({
      message: `Validation error. Missing required fields: ${missing.join(', ')}`
    });
  }
  next();
};

module.exports = { validateFields };