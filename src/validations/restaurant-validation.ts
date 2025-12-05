import { z, ZodType } from "zod"

export class RestaurantValidation {
  static readonly CREATE: ZodType = z.object({
    name: z.string().min(1).max(100),
    description: z.string().min(1),
    is_open: z.boolean().optional(),
  })

  static readonly UPDATE: ZodType = z.object({
    name: z.string().min(1).max(100).optional(),
    description: z.string().min(1).optional(),
    is_open: z.boolean().optional(),
  })
}