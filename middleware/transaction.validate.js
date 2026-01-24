import { z } from 'zod';

const transactionValidate = (schema) => (req, res, next) => {
    try {
        schema.parse({
            body: req.body,
            query: req.query,
            params: req.params,
        });
        next();
    } catch (e) {
        if (e instanceof z.ZodError) {
            return res.status(400).json(e.errors);
        }
        return res.status(500).send("Internal Server Error");
    }
};

export default transactionValidate;