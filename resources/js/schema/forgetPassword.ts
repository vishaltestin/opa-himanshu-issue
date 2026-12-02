import { z } from 'zod';

export const forgotPasswordSchema = z
  .object({
    contact: z.enum(['email', 'phone']),
    emailOrPhone: z.string().min(1, 'This field is required').max(255, 'Input cannot exceed 255 characters'),
  })
  .superRefine((data, ctx) => {
    const { contact, emailOrPhone } = data;

    if (emailOrPhone.length === 0) return;

    if (contact === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailOrPhone)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['emailOrPhone'],
          message: 'Invalid email address',
        });
      }
    } else if (contact === 'phone') {
      const phoneRegex = /^[0-9]{5,15}$/;
      if (!phoneRegex.test(emailOrPhone)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['emailOrPhone'],
          message: 'Invalid phone number',
        });
      }
    }
  });

export type ForgotPasswordSchemaType = z.infer<typeof forgotPasswordSchema>;
