// middleware/validateResource.js
const paymentMethodValidate = (schema) => (req, res, next) => {
    try {
        // Parse the request body, query, and params against the schema
        schema.parse({
            body: req.body,
            query: req.query,
            params: req.params,
        });
        next();
    } catch (e) {
        // If validation fails, return 400 and the Zod error messages
        return res.status(400).send(e.errors);
    }
};

export default paymentMethodValidate;