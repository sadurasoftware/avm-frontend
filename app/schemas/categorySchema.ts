import { z } from 'zod'

export const categorySchema = z.object({
  categoryName: z
    .string()
    .min(1, 'Category name is required'),
  code: z.string().min(1, 'Code is required'),

})