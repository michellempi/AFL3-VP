import { z } from "zod"

export class OrderValidation {
  static readonly CREATE = z.object({
    customer_id: z.number(),
    restaurant_id: z.number(),
    items_count: z.number().min(1),
  })

  static readonly UPDATE = z.object({
    customer_id: z.number().optional(),
    restaurant_id: z.number().optional(),
    items_count: z.number().min(1).optional(),
  })
}
