import { Request, Response, NextFunction } from "express"
import { OrderService } from "../services/order-service"

export class OrderController {
  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const request = req.body
      const response = await OrderService.create(request)
      res.status(201).json({
        data: response,
      })
    } catch (error) {
      next(error)
    }
  }

  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const customerId = req.query.customer_id as string | undefined
      const restaurantId = req.query.restaurant_id as string | undefined

      if (customerId) {
        const response = await OrderService.getByCustomerId(parseInt(customerId))
        res.status(200).json({
          data: response,
        })
      } else if (restaurantId) {
        const response = await OrderService.getByRestaurantId(parseInt(restaurantId))
        res.status(200).json({
          data: response,
        })
      } else {
        const response = await OrderService.getAll()
        res.status(200).json({
          data: response,
        })
      }
    } catch (error) {
      next(error)
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction) {
  try {
    const id = parseInt(req.params.id)
    const response = await OrderService.getById(id)

    res.status(200).json({
      data: response,
    })
  } catch (error) {
    next(error)
  }
}

static async update(req: Request, res: Response, next: NextFunction) {
  try {
    const id = parseInt(req.params.id)
    const request = req.body
    const response = await OrderService.update(id, request)

    res.status(200).json({
      data: response,
    })
  } catch (error) {
    next(error)
  }
}

static async delete(req: Request, res: Response, next: NextFunction) {
  try {
    const id = parseInt(req.params.id)
    await OrderService.delete(id)

    res.status(200).json({
      message: "Order deleted",
    })
  } catch (error) {
    next(error)
  }
}


}