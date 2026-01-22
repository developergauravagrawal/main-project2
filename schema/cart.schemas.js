import {z} from 'zod';
import db from '../dbConnection.js';
import e from 'express';

// Schema for ID parameters (used in GET by ID, PUT, DELETE)
export const cartIdSchema = z.object({
    id: z.string().regex(/^\d+$/, { message: "ID must be a numeric string" }).transform(Number)
});

// Schema for POST $$ Update
export const cartSchema = z.object ({
    user_id: z.number().int().positive({message: "User Id must be positive integer"}),
  create_at: z.string().datetime().optional()
})


export default cartSchema;