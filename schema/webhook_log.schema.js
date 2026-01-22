import { z } from 'zod';
import db from '../dbConnection.js';

export const webhookLogSchema = z.object({
  event_type: z
    .string({ required_error: "event_type is required" })
    .min(1, "Event type cannot be empty"),

  // Payloads can be JSON objects or strings.
  // We accept either, but usually, you want to store this as a JSON string.
  payload: z.union([z.string(), z.record(z.any()), z.array(z.any())], {
    required_error: "payload is required",
    invalid_type_error: "payload must be a string or JSON object",
  }),

  // Optional: defaults to current time if not provided
  received_at: z.string().datetime().optional(),
});

export default webhookLogSchema;