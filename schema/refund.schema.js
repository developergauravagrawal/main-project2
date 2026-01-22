import {z} from 'zod';
import db from '../dbConnection.js';
import { tr } from 'zod/locales';

export const refundSchema = z.object ({
    transaction_id: z.string().min(1,{message: "Transaction Id must be positive integer"}),
    refund_amount : z.number().int().positive({message: "Refund Amount must be positive integer"}),
    refund_status : z.string().min(1, { message: "Refund Status is too short" }),
    create_at : z.string().datetime().optional()
})


export default refundSchema;