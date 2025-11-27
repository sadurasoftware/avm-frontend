import { z } from 'zod'

export const otpSchema = z.object({
  inputOtp: z.string().min(1, 'otp cannot be empty')
  .min(6, 'otp must be 6 characters long'),
})