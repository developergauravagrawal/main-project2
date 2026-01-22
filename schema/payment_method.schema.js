import {z } from 'zod';
import db from '../dbConnection.js';

export const paymentMethodSchema = z.object({
  method_name: z
    .string({
      required_error: "method_name is required",
      invalid_type_error: "method_name must be a string",
    })
    .trim() // Removes leading/trailing whitespace
    .min(1, "method_name cannot be empty")
    // Optional: Add a max length if your DB column is VARCHAR(50) or similar
    .max(100, "method_name is too long"), 
});

export default paymentMethodSchema;