import { Request, Response, NextFunction } from "express"
import { RestaurantService } from "../services/restaurant-service"

export class RestaurantController {
  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const request = req.body
      const response = await RestaurantService.create(request)
      res.status(201).json({
        data: response,
      })
    } catch (error) {
      next(error)
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const restaurantId = parseInt(req.params.id)
      const response = await RestaurantService.getById(restaurantId)
      res.status(200).json({
        data: response,
      })
    } catch (error) {
      next(error)
    }
  }

  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const isOpenQuery = req.query.is_open as string | undefined
      
      if (isOpenQuery !== undefined) {
        const isOpen = isOpenQuery === "true"
        const response = await RestaurantService.getByStatus(isOpen)
        res.status(200).json({
          data: response,
        })
      } else {
        const response = await RestaurantService.getAll()
        res.status(200).json({
          data: response,
        })
      }
    } catch (error) {
      next(error)
    }
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    try {
      const restaurantId = parseInt(req.params.id)
      const request = req.body
      const response = await RestaurantService.update(restaurantId, request)
      res.status(200).json({
        data: response,
      })
    } catch (error) {
      next(error)
    }
  }

  static async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const restaurantId = parseInt(req.params.id)
      const response = await RestaurantService.delete(restaurantId)
      res.status(200).json({
        data: response,
      })
    } catch (error) {
      next(error)
    }
  }
}