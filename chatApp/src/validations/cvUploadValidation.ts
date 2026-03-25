import { z } from "zod";

export const preCvInfoClient = z.object({
  firstName: z.string().trim().min(3, "First name must be at least 3 characters"),

  lastName: z.string().trim().min(3, "Last name must be at least 3 characters"),

  gender: z.enum(["MALE", "FEMALE", "OTHERS"]).default("MALE"),

  country: z.string().trim().optional(),

  category: z.string().optional(),

  location: z.string().trim().optional(),

  workExperience: z
    .string()
    .trim()
    .max(500, "Work experience too long")
    .optional(),

  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Invalid email"),

  phoneNumber: z
    .string()
    .trim()
    .regex(/^\+?[0-9]{7,15}$/, "Invalid phone number"),

    // ✅ ADD THIS
  cvUrl: z.string().min(1, "CV URL is required"),
}).strict();
