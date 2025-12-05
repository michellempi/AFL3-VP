import { Order } from "../../generated/prisma"

export interface OrderResponse {
  id: number
  customer_id: number
  restaurant_id: number
  items_count: number
  ordered_at: Date
  estimated_arrival_time: Date
  customer?: {
    id: number
    name: string
  }
  restaurant?: {
    id: number
    name: string
  }
}

export interface OrderCreateRequest {
  customer_id: number
  restaurant_id: number
  items_count: number
}

export function toOrderResponse(prismaOrder: any): OrderResponse {
  return {
    id: prismaOrder.id,
    customer_id: prismaOrder.customer_id,
    restaurant_id: prismaOrder.restaurant_id,
    items_count: prismaOrder.items_count,
    ordered_at: prismaOrder.ordered_at,
    estimated_arrival_time: prismaOrder.estimated_arrival_time,
    customer: prismaOrder.customer ? {
      id: prismaOrder.customer.id,
      name: prismaOrder.customer.name,
    } : undefined,
    restaurant: prismaOrder.restaurant ? {
      id: prismaOrder.restaurant.id,
      name: prismaOrder.restaurant.name,
    } : undefined,
  }
}

export function toOrderResponseList(prismaOrders: any[]): OrderResponse[] {
  return prismaOrders.map((order) => toOrderResponse(order))
}