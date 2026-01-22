import {z} from 'zod';
import db from '../dbConnection.js';

export const productSchema = z.object ({
    product_name: z.string().trim().min(1).max(255,{message: "Product Name must be positive integer"}),
    price: z.number().int().positive({message: "Product Price must be positive integer"}),
    description: z.string().optional({ message: "Product description is too short" }),
    stock: z.number().int().positive({message: "Product Stock must be positive integer"}),
    create_at : z.string().datetime().optional()
})

export default productSchema;