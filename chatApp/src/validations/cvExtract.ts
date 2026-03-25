import { z } from "zod"

export const cvData = z.object({
  fullName: z.string().min(3),
  contact: z.string().regex(/^\+?[0-9]{7,15}$/),

  experienceYears: z.number().optional(),

  clientEmail: z.string().email().toLowerCase().optional(),

  expectedSalaryMin: z.number().optional(),
  expectedSalaryMax: z.number().optional(),
  currentSalary: z.number().optional(),

  currency: z.enum(["AED", "USD", "INR", "NPR"]).optional(),

  jobCategory: z.enum([
    "BLUE_COLLAR",
    "WHITE_COLLAR",
    "MANAGEMENT",
    "FREELANCE"
  ]).optional(),

  salaryBand: z.enum(["LOW", "MEDIUM", "HIGH", "EXECUTIVE"]).optional(),

  salaryType: z.enum(["MONTHLY", "YEARLY", "HOURLY", "WEEKLY"]).optional(),

  visaStatus: z.enum([
    "VISIT_VISA",
    "CANCELLED",
    "EMPLOYED"
  ]).optional()
});



export const updateCVRecordSchema = z.object({
  fileUrl: z.string().url().optional(),

  rawText: z.string().optional(),

  parsedJson: cvData.optional(),

  candidateId: z.number().int().positive().optional()
});