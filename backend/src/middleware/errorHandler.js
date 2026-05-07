const { ZodError } = require('zod');

module.exports = (err, req, res, next) => {
  if (err instanceof ZodError) {
    return res.status(400).json({ message: 'Validation failed', errors: err.errors });
  }

  console.error(err);
  res.status(err.status || 500).json({ message: err.message || 'Internal server error' });
};
