import { number, z } from 'zod';
import db from '../dbConnection.js';

// Schema for POST or UPDATE
export const cartItemSchema = z.object ({
    cart_id: z.number().int().positive({message: "Cart Id must be positive integer"}),
    product_id: z.number().int().positive({message: "Product Id must be positive integer"}),
    quantity: z.number().int().positive({message: "Quantity must be positive integer"}),
    price: z.number().int().positive({message: "Price must be positive integer"})
})

// Schema for ID parameters (used in GET by ID, PUT, DELETE)
export const cartItemIdSchema = z.object({
    id: z.string().regex(/^\d+$/, { message: "ID must be a numeric string" }).transform(Number)
});

export default cartItemSchema;