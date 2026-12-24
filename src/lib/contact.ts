import { z } from "zod";
export const schema = z.object({
  name: z
    .string()
    .trim()
    .min(2)
    .max(100)
    .regex(/^[^\r\n]+$/),
  email: z.email().max(254),
  subject: z
    .string()
    .trim()
    .min(3)
    .max(140)
    .regex(/^[^\r\n]+$/),
  message: z.string().trim().min(10).max(3000),
});
