import { z } from "zod";

export const changePasswordSchema = z
  .object({
    old_password: z.string().min(6, "Old password must be at least 6 characters"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters.")
      .regex(/[a-z]/, "Password must include uppercase, lowercase, number and special character.")
      .regex(/[A-Z]/, "Password must include uppercase, lowercase, number and special character.")
      .regex(/[0-9]/, "Password must include uppercase, lowercase, number and special character.")
      .regex(/[@$!%*#?&]/, "Password must include uppercase, lowercase, number and special character."),
    password_confirmation: z.string().min(8), // Updated to match the new minimum
  })
  .refine((data) => data.password === data.password_confirmation, {
    message: "Passwords do not match",
    path: ["password_confirmation"],
  })
  .refine((data) => data.old_password !== data.password, {
    message: "New password cannot be the same as the current password",
    path: ["password"],
  });

export type ChangePasswordValues = z.infer<typeof changePasswordSchema>;
