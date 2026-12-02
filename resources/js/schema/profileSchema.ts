import { z } from "zod";

export const profileSchema = z.object({
  name: z.string().min(1, "Username is required").max(100, "Username cannot exceed 100 characters"),

  // state: z.string().min(1, "State is required").max(100, "State name is too long"),

  // gender: z.string().min(1, "Gender is required").max(50),

  // age: z.string().optional(),

  // grade: z.string().min(1, "Grade is required").max(50),

  // school_name: z.string().min(1, "School name is required").max(255, "School name cannot exceed 255 characters").regex(/^[^<>]*$/, "HTML tags and angle brackets are not allowed"),

  occupation: z.string().regex(/^[^<>]*$/, "HTML tags and angle brackets are not allowed").optional(),

  unique_code: z.string().optional(),

  code: z.string().optional(),

  // bio: z.string().min(1, "Bio is required").max(500, "Bio cannot exceed 500 characters").regex(/^[^<>]*$/, "HTML tags and angle brackets are not allowed"),
});

export const welcomeProfileSchema = z.object({
  name: z.string().min(1, "Username is required").max(100, "Username cannot exceed 100 characters"),

  // state: z.string().min(1, "State is required").max(100, "State name is too long"),

  // gender: z.string().min(1, "Gender is required").max(50),

  // age: z.string().min(1, "Age is required").max(3, "Please enter a valid age"),

  // grade: z.string().min(1, "Grade is required").max(50),

  // school_name: z.string().min(1, "School name is required").max(255, "School name cannot exceed 255 characters").regex(/^[^<>]*$/, "HTML tags and angle brackets are not allowed"),

  occupation: z.string().min(1, "Occupation is required").max(255, "Occupation cannot exceed 255 characters").regex(/^[^<>]*$/, "HTML tags and angle brackets are not allowed"),

  unique_code: z.enum(["yes", "no"], {
    message: "Please select yes or no",
  }).optional(),

  code: z.string().trim().max(50, "Code cannot exceed 50 characters").optional(),

  // bio: z.string().min(1, "Bio is required").max(500, "Bio cannot exceed 500 characters").regex(/^[^<>]*$/, "HTML tags and angle brackets are not allowed"),
})
.superRefine((data, ctx) => {
  if (data.unique_code === "yes" && (!data.code || data.code.trim() === "")) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["code"],
      message: "Please enter your unique code",
    });
  }
});

export type WelcomeProfileFormValues = z.infer<typeof welcomeProfileSchema>;
export type ProfileFormValues = z.infer<typeof profileSchema>;

