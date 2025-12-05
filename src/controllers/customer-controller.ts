import { Request, Response, NextFunction } from "express"
import { CustomerService } from "../services/customer-service"

export class CustomerController {
  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const request = req.body
      const response = await CustomerService.create(request)
      res.status(201).json({
        data: response,
      })
    } catch (error) {
      next(error)
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const customerId = parseInt(req.params.id)
      const response = await CustomerService.getById(customerId)
      res.status(200).json({
        data: response,
      })
    } catch (error) {
      next(error)
    }
  }

  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const response = await CustomerService.getAll()
      res.status(200).json({
        data: response,
      })
    } catch (error) {
      next(error)
    }
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    try {
      const customerId = parseInt(req.params.id)
      const request = req.body
      const response = await CustomerService.update(customerId, request)
      res.status(200).json({
        data: response,
      })
    } catch (error) {
      next(error)
    }
  }

  static async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const customerId = parseInt(req.params.id)
      const response = await CustomerService.delete(customerId)
      res.status(200).json({
        data: response,
      })
    } catch (error) {
      next(error)
    }
  }
}