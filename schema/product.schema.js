import {z} from 'zod';
import db from '../dbConnection.js';

export const productSchemaBody = z.object ({
    product_name: z.string().trim().min(1).max(255,{message: "Product Name must be positive integer"}),
    price: z.coerce.number().int().positive({message: "Product Price must be positive integer"}),
    description: z.string().optional({ message: "Product description is too short" }),
    stock: z.coerce.number().int().positive({message: "Product Stock must be positive integer"}),
    create_at : z.string().datetime().optional()
})

export const productIdSchema = z.object({
    id: z.string().regex(/^\d+$/, { message: "ID must be a numeric string" }).transform(Number)
});
