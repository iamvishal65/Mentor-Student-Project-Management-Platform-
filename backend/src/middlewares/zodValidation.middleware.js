const zodValidator = (Schema) => {
  return (req, res, next) => {
    try {
      const validator = Schema.safeParse(req.body);
      if (!validator.success) {
        return next(validator.error);
      }
      req.validatedData = validator.data;
      next();
    } catch (err) {
      next(err);
    }
  };
};

module.exports = zodValidator;
