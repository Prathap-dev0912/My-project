import z from "zod";


export const signUpSchema = z.object({
  email: z.email("Invalid email").min(1, "Email is Required"),
  firstName: z
    .string()
    .min(1, "First name is required")
    .min(2, "First name must be at least 2 characters"),
  lastName: z
    .string()
    .min(1, "Last name is required")
    .min(2, "Last name must be at least 2 characters"),
});
export type SignUpValues = z.infer<typeof signUpSchema>;

export const verifyOtpSchema = z.object({
  otp: z
    .string()
    .length(6, "OTP must be exactly 6 digits")
    .regex(/^[0-9]+$/, "OTP must contain only numbers"),
});
export type VerifyOtpForm = z.infer<typeof verifyOtpSchema>;

export const loginSchema = z.object({
  email: z.email("Invalid email").min(1, "Email is Required"),
});
export type LoginValues = z.infer<typeof loginSchema>;