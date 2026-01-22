export const userValidate = (schema) => (req, res, next) => {
  try {
    // 1. Validate the request body against the schema
    const result = schema.safeParse(req.body);

    // 2. If validation fails, stop the request and send errors
    if (!result.success) {
      // Format the Zod errors into a clean array of messages
      const errorMessages = result.error.errors.map((err) => ({
        field: err.path[0],
        message: err.message,
      }));

      return res.status(400).json({
        status: "fail",
        errors: errorMessages,
      });
    }

    // 3. OPTIONAL: Replace req.body with the sanitized data
    // This strips out any extra fields the user might have sent (security best practice)
    req.body = result.data;

    // 4. Move to the next middleware (the controller)
    next();
    
  } catch (error) {
    return res.status(500).json({ error: "Internal Server Error" });
  }
};