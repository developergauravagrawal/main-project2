import {z} from 'zod';
import db from '../dbConnection.js';


/* post order */
export const orderSchema = z.object ({
    user_id: z.coerce.number().int().positive({message: "User Id must be positive integer"}),
    cart_id : z.coerce.number().int().positive({message: "Cart Id must be positive integer"}),
    transaction_id : z.string().min(1,{message: "Transaction Id must be positive integer"}),
    order_amount : z.number().int().positive({message: "Order Amount must be positive integer"}),
    order_status : z.string().min(1, { message: "Order Status is too short" }),
    create_at : z.string().datetime().optional()
})

// Schema for URL Parameters (GET/:id, DELETE/:id)
export const orderIdSchema = z.object({
    id: z.string().regex(/^\d+$/, "ID must be a numeric string").transform(Number)
});


export default orderSchema;