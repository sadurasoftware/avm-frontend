import { z } from 'zod'

export const loginSchema = z.object({
  password: z
    .string()
    .max(20, 'Password cannot be more than 20 characters')
    .min(8, 'Password must be at least 8 characters')
    .min(1, 'Password is required'),
  email: z.string().email('Please enter a valid email'),

})