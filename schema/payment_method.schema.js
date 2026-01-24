// schemas/paymentMethodSchema.js
import { z } from 'zod';

// Schema for POST and PUT requests (Validating the Body)
export const createPaymentMethodSchema = z.object({
    body: z.object({
        method_name: z.string({
            required_error: "Method name is required",
            invalid_type_error: "Method name must be a string",
        }).min(2, "Method name must be at least 2 characters long"),
    }),
});

// Schema for requests requiring an ID (GET by ID, PUT, DELETE)
export const paymentMethodIdSchema = z.object({
    params: z.object({
        id: z.string().regex(/^\d+$/, "ID must be a numeric string"),
    }),
});

// For PUT, we often need both ID (params) and Data (body)
export const updatePaymentMethodSchema = z.object({
    params: z.object({
        id: z.string().regex(/^\d+$/, "ID must be a numeric string"),
    }),
    body: z.object({
        method_name: z.string().min(2, "Method name must be at least 2 characters long"),
    }),
});