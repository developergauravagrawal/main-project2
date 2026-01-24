// middleware/validate.js
export const orderValidateBody = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({
      status: "fail",
      errors: result.error.errors.map((e) => ({ field: e.path[0], message: e.message })),
    });
  }
  req.body = result.data;
  next();
};

export const orderValidateParams = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.params);
  if (!result.success) {
    return res.status(400).json({ status: "fail", error: "Invalid ID format" });
  }
  req.params = result.data;
  next();
};