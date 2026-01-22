// middleware/validate.js

// 1. Validate Request Body (for POST/PUT data)
export const cartItemValidateBody = (schema) => (req, res, next) => {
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

  // Replace body with sanitized data (removes unknown fields)
  req.body = result.data;
  next();
};

// 2. Validate URL Parameters (for IDs in GET/PUT/DELETE)
export const cartItemValidateParams = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.params);

  if (!result.success) {
    return res.status(400).json({
      status: "fail",
      error: "Invalid ID parameter. It must be a numeric string.",
    });
  }

  // Replace params with transformed data (e.g., converts string "123" to number 123)
  req.params = result.data;
  next();
};