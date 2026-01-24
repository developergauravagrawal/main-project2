import { z } from 'zod';
import db from '../dbConnection.js';

export const webhookLogSchema = z.object({
  event_type: z
    .string({ required_error: "event_type is required" })
    .min(3, "Event type cannot be empty"),
  payload: z.union([z.string(), z.record(z.any()), z.array(z.any())], {
    required_error: "payload is required",
    invalid_type_error: "payload must be a string or JSON object",
  }),
  received_at: z.string().datetime().optional().or(z.date()),
});

export const webhookLogIdSchema = z.object({
  id: z.string().regex(/^\d+$/, { message: "ID must be a numeric string" }).transform(Number)
});