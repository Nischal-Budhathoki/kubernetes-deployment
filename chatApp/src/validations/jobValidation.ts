import { z } from "zod"

export const createJobSchema = z.object({
  title: z.string().trim().min(3),

  description: z.string().trim().min(10),

  category: z.string().trim().min(2),

  location: z.string().trim().min(2),

  // ✅ Better salary structure
  salaryMin: z.number().optional(),
  salaryMax: z.number().optional(),

  // ✅ Important fields
  experienceLevel: z.enum(["JUNIOR", "MID", "SENIOR"]).optional(),

  employmentType: z.enum([
    "FULL_TIME",
    "PART_TIME",
    "CONTRACT",
    "INTERNSHIP",
  ]).optional(),

  // ✅ Skills (VERY IMPORTANT for matching)
  skills: z.array(z.string()).optional(),
});

export const applyJobSchema = z.object({
  jobId: z.number(),
});

export const updateApplicationStatusSchema = z.object({
  status: z.enum([
    "PENDING",
    "REVIEWED",
    "SHORTLISTED",
    "REJECTED",
    "HIRED",
  ]),
});

