import {z} from 'zod';
import db from '../dbConnection.js';


export const userSignupSchema = z.object({
    name: z
        .string({ required_error: "Name is required" })
        .min(3, "Name must be at least 3 characters long"),

  email: z
    .string({ required_error: "Email is required" })
    .email("Invalid email address"),

  password: z
    .string({ required_error: "Password is required" })
    .min(8, "Password must be at least 8 characters long"), 
    // You can add .regex() here to enforce numbers/special chars

  phone: z
    .string()
    .min(10, "Phone number must be valid")
    .optional(), // Making optional since it wasn't in your req.body destructuring
});

export const userLoginSchema = z.object({
  email: z
    .string({ required_error: "Email is required" })
    .email(),
    
  password: z
    .string({ required_error: "Password is required" })
    .min(1),
});

