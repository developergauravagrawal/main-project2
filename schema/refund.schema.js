import {z} from 'zod';
import db from '../dbConnection.js';
import { tr } from 'zod/locales';

export const refundSchema = z.object ({
    transaction_id: z.coerce.string().min(1,{message: "Transaction Id must be positive integer"}),
    refund_amount : z.coerce.number().int().positive({message: "Refund Amount must be positive integer"}),
    refund_status : z.string().min(1, { message: "Refund Status is too short" }),
    create_at : z.string().datetime().optional().or(z.date()),
})

export const refundIdSchema = z.object({
    id: z.string().regex(/^\d+$/, "ID must be a numeric string").transform(Number)
});