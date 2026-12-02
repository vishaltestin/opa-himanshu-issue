import { z } from "zod";

export const loginSchema = z.object({
  userid: z.string()
        .trim()
        .toLowerCase() // Standardize emails for backend lookup
        .min(5, "Enter valid email or phone number")
        .max(255, "Input is too long") // Prevent massive payloads
        .refine((value) => {
            // Use strict regex for both scenarios
            const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
            const isPhone = /^\d{5,15}$/.test(value);
            return isEmail || isPhone;
        }, "Must be a valid email or phone number"),
        
    password: z.string()
        .min(6, "Password must be at least 6 characters")
        .max(72, "Password is too long"),
});

export type LoginSchemaType = z.infer<typeof loginSchema>;