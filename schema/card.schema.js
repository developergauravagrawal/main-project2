import { number, z } from 'zod';
import db from '../dbConnection.js';

export const cardSchema = z.object ({
    user_id: z.number({ required_error: "User ID is required" }).int().positive({message: "User Id must be positive integer"}),
    card_type: z.enum(['Visa', 'MasterCard', 'RuPay', 'Amex'], { 
    errorMap: () => ({ message: "Card type must be Visa, MasterCard, RuPay, or Amex" }) 
  }),
  card_number: z.string()
    .regex(/^\d{16}$/, { message: "Card number must be exactly 16 digits" }).min(13).max(19), // Basic regex for 16 digits
  expiry_date: z.string()
    .regex(/^(0[1-9]|1[0-2])\/?([0-9]{2})$/, { message: "Expiry date must be in MM/YY format" }),
  holder_name: z.string().min(2, { message: "Holder name is too short" }).max(50),
  card_token: z.string().optional(),
})

// Schema for ID parameters (used in GET by ID, PUT, DELETE)
export const cardIdSchema = z.object({
  id: z.string().regex(/^\d+$/, { message: "ID must be a numeric string" }).transform(Number)
});


export default cardSchema;