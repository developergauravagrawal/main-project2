export const cardValidate = (schema) => (req, res, next) => {
  try {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({
        status: "fail",
        errors: result.error.errors.map((err) => ({
          field: err.path[0],
          message: err.message,
        })),
      });
    }
    // Replace body with sanitized data
    req.body = result.data;
    next();
  } catch (error) {
    return res.status(500).json({ error: "Validation Error" });
  }
};