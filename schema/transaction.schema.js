import {z} from 'zod';
import db from '../dbConnection.js';

export const transactionSchema = z.object ({
    user_id: z.number().int().positive({message: "User Id must be positive integer"}),
    method_id : z.number().int().positive({message: "Method Id must be positive integer"}),
    amount : z.number().int().positive({message: "Amount must be positive integer"}),
    currency : z.string().min(1, { message: "Currency is too short" }),
    status : z.string().min(1, { message: "Status is too short" }),
    transaction_ref : z.string().min(1, { message: "Transaction Ref is too short" }),
    create_at : z.string().datetime().optional()
})


export default transactionSchema;