import { z } from 'zod'

export const registerSchema = z.object({
  terms: z
    .boolean()
    .refine(val => val === true, 'You must accept the terms and conditions'),
  password: z
    .string()
    .max(20, 'Password cannot be more than 20 characters')
    .min(8, 'Password must be at least 8 characters')
    .min(1, 'Password is required'),
  confirmPassword: z
    .string()
    .min(1, 'Confirm password is required'),
  email: z.string().email('Please enter a valid email'),
  lastName: z.string().min(1, 'Last Name is required'),
  firstName: z.string()
    .min(3, 'First name must be atleast 3 characters.')
    .min(1, 'First Name is required'),
}).superRefine((data, ctx) => {
    if (data.password !== data.confirmPassword) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Passwords do not match",
        path: ["confirmPassword"],
      });
    }
  });