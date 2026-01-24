import { z } from 'zod';

const productValidate = (schema) => (req, res, next) => {
    try {
        // Validate request body, query, and params against the schema
        schema.parse({
            body: req.body,
            query: req.query,
            params: req.params,
        });
        next();
    } catch (e) {
        if (e instanceof z.ZodError) {
            // Return validation errors (400 Bad Request)
            return res.status(400).json(e.errors);
        }
        return res.status(500).send("Internal Server Error");
    }
};

export default productValidate;