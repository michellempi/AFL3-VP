import { prismaClient } from "../util/database-utils"
import { ResponseError } from "../error/response-error"
import { 
  OrderCreateRequest, 
  OrderResponse, 
  toOrderResponse, 
  toOrderResponseList 
} from "../models/order-model"
import { Validation } from "../validations/validation"
import { OrderValidation } from "../validations/order-validation"

export class OrderService {
  static async create(request: OrderCreateRequest): Promise<OrderResponse> {
    const createRequest = Validation.validate(OrderValidation.CREATE, request)

    // Check if customer exists
    const customer = await prismaClient.customer.findUnique({
      where: {
        id: createRequest.customer_id,
      },
    })

    if (!customer) {
      throw new ResponseError(404, "Customer not found")
    }

    // Check if restaurant exists
    const restaurant = await prismaClient.restaurant.findUnique({
      where: {
        id: createRequest.restaurant_id,
      },
    })

    if (!restaurant) {
      throw new ResponseError(404, "Restaurant not found")
    }

    // Calculate ETA: 10 minutes per item + 10 minutes for delivery
    const orderedAt = new Date()
    const etaMinutes = (createRequest.items_count * 10) + 10
    const estimatedArrivalTime = new Date(orderedAt.getTime() + etaMinutes * 60000)

    const order = await prismaClient.order.create({
      data: {
        customer_id: createRequest.customer_id,
        restaurant_id: createRequest.restaurant_id,
        items_count: createRequest.items_count,
        ordered_at: orderedAt,
        estimated_arrival_time: estimatedArrivalTime,
      },
      include: {
        customer: true,
        restaurant: true,
      },
    })

    return toOrderResponse(order)
  }

  static async getAll(): Promise<OrderResponse[]> {
    const orders = await prismaClient.order.findMany({
      include: {
        customer: true,
        restaurant: true,
      },
    })
    return toOrderResponseList(orders)
  }

  static async getByCustomerId(customerId: number): Promise<OrderResponse[]> {
    const orders = await prismaClient.order.findMany({
      where: {
        customer_id: customerId,
      },
      include: {
        customer: true,
        restaurant: true,
      },
    })
    return toOrderResponseList(orders)
  }

  static async getByRestaurantId(restaurantId: number): Promise<OrderResponse[]> {
    const orders = await prismaClient.order.findMany({
      where: {
        restaurant_id: restaurantId,
      },
      include: {
        customer: true,
        restaurant: true,
      },
    })
    return toOrderResponseList(orders)
  }

  static async getById(id: number) {
  const order = await prismaClient.order.findUnique({
    where: { id },
    include: {
      customer: true,
      restaurant: true,
    },
  })

  if (!order) {
    throw new Error("Order not found")
  }

  return toOrderResponse(order)
}

static async update(id: number, request: any): Promise<OrderResponse> {
  const updateRequest = Validation.validate(OrderValidation.UPDATE, request)

  // Check if order exists
  const existingOrder = await prismaClient.order.findUnique({
    where: { id },
  })
  if (!existingOrder) {
    throw new ResponseError(404, "Order not found")
  }

  // Validate customer only if customer_id is provided
  if (updateRequest.customer_id !== undefined) {
    const customer = await prismaClient.customer.findUnique({
      where: { id: updateRequest.customer_id },
    })
    if (!customer) {
      throw new ResponseError(404, "Customer not found")
    }
  }

  // Validate restaurant only if restaurant_id is provided
  if (updateRequest.restaurant_id !== undefined) {
    const restaurant = await prismaClient.restaurant.findUnique({
      where: { id: updateRequest.restaurant_id },
    })
    if (!restaurant) {
      throw new ResponseError(404, "Restaurant not found")
    }
  }

  // Recalculate ETA ONLY if items_count is updated
  let etaMinutes = existingOrder.items_count * 10 + 10
  let orderedAt = existingOrder.ordered_at
  let estimatedArrivalTime = existingOrder.estimated_arrival_time

  if (updateRequest.items_count !== undefined) {
    orderedAt = new Date()
    etaMinutes = updateRequest.items_count * 10 + 10
    estimatedArrivalTime = new Date(orderedAt.getTime() + etaMinutes * 60000)
  }

  const updatedOrder = await prismaClient.order.update({
    where: { id },
    data: {
      customer_id: updateRequest.customer_id ?? existingOrder.customer_id,
      restaurant_id: updateRequest.restaurant_id ?? existingOrder.restaurant_id,
      items_count: updateRequest.items_count ?? existingOrder.items_count,
      ordered_at: orderedAt,
      estimated_arrival_time: estimatedArrivalTime,
    },
    include: {
      customer: true,
      restaurant: true,
    },
  })

  return toOrderResponse(updatedOrder)
}


static async delete(id: number): Promise<boolean> {
  const existingOrder = await prismaClient.order.findUnique({
    where: { id },
  })

  if (!existingOrder) {
    throw new ResponseError(404, "Order not found")
  }

  await prismaClient.order.delete({
    where: { id },
  })

  return true
}
}