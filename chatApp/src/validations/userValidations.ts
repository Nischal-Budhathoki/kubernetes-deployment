import { z } from "zod";

const passwordSchema = z
  .string()
  .min(6, "Password must be at least 6 characters")
  .regex(
    /^(?=.*[A-Za-z])(?=.*\d)/,
    "Password must contain at least one letter and one number"
  );

export const registerSchema = z.object({
  firstName: z.string().min(3, "First name must be at least 3 characters"),

  lastName: z.string().min(3, "Last name must be at least 3 characters"),

  userName: z.string().min(3, "Username must be at least 3 characters"),

  email: z.string().email("Invalid email").toLowerCase(),

  password: passwordSchema,

  phoneNumber: z
    .string()
    .regex(/^\+?[0-9]{7,15}$/, "Invalid phone number"),

  roles: z
    .enum(["SAPANA", "SOKEN", "ISHWAR", "ADMIN"])
    .default("SAPANA"),
});

export const loginSchema = z.object({
  userName: z.string().min(3, "Username must be at least 3 characters"),

  password: passwordSchema,
});