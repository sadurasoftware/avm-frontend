export type User = {
  id: number
  firstname: string
  lastname: string
  email: string
  password: string
  isVerified: boolean
  isActive:boolean
  otp:string
  otpExpiresAt:string
  createdAt: string
  updatedAt: string
}