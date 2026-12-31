function validateEmployeePayload({ partial = false } = {}) {
  return (req, res, next) => {
    const body = req.body ?? {};
    const errors = [];

    if (!partial || body.name !== undefined) {
      if (typeof body.name !== 'string' || body.name.trim().length < 2) {
        errors.push('name must be a string with at least 2 characters');
      }
    }

    if (!partial || body.salary !== undefined) {
      const salary = Number(body.salary);
      if (!Number.isFinite(salary) || salary < 0) {
        errors.push('salary must be a non-negative number');
      }
    }

    if (errors.length > 0) {
      res.status(400).json({ error: 'Validation failed', details: errors });
      return;
    }
    next();
  };
}

module.exports = { validateEmployeePayload };
