import {z} from 'zod';
import db from '../dbConnection.js';

export const transactionSchemaBody = z.object ({
    user_id: z.coerce.number().int().positive({message: "User Id must be positive integer"}),
    method_id : z.coerce.number().int().positive({message: "Method Id must be positive integer"}),
    amount : z.coerce.number().int().positive({message: "Amount must be positive integer"}),
    currency : z.string().min(3, { message: "Currency is too short" }),
    status : z.string().min(3, { message: "Status is too short" }),
    transaction_ref : z.string().min(5, { message: "Transaction Ref is too short" }),
    create_at : z.string().datetime().optional().or(z.date()),
});

export const transactionIdSchema = z.object({
    id: z.string().regex(/^\d+$/, { message: "ID must be a numeric string" }).transform(Number)
});