import { prismaClient } from "../util/database-utils"
import { ResponseError } from "../error/response-error"
import { 
  RestaurantCreateRequest, 
  RestaurantUpdateRequest, 
  RestaurantResponse, 
  toRestaurantResponse, 
  toRestaurantResponseList 
} from "../models/restaurant-model"
import { Validation } from "../validations/validation"
import { RestaurantValidation } from "../validations/restaurant-validation"

export class RestaurantService {
  static async create(request: RestaurantCreateRequest): Promise<RestaurantResponse> {
    const createRequest = Validation.validate(RestaurantValidation.CREATE, request)

    const restaurant = await prismaClient.restaurant.create({
      data: {
        name: createRequest.name,
        description: createRequest.description,
        is_open: createRequest.is_open ?? true,
      },
    })

    return toRestaurantResponse(restaurant)
  }

  static async getById(restaurantId: number): Promise<RestaurantResponse> {
    const restaurant = await prismaClient.restaurant.findUnique({
      where: {
        id: restaurantId,
      },
    })

    if (!restaurant) {
      throw new ResponseError(404, "Restaurant not found")
    }

    return toRestaurantResponse(restaurant)
  }

  static async getAll(): Promise<RestaurantResponse[]> {
    const restaurants = await prismaClient.restaurant.findMany()
    return toRestaurantResponseList(restaurants)
  }

  static async getByStatus(isOpen: boolean): Promise<RestaurantResponse[]> {
    const restaurants = await prismaClient.restaurant.findMany({
      where: {
        is_open: isOpen,
      },
    })
    return toRestaurantResponseList(restaurants)
  }

  static async update(restaurantId: number, request: RestaurantUpdateRequest): Promise<RestaurantResponse> {
    const updateRequest = Validation.validate(RestaurantValidation.UPDATE, request)

    const restaurant = await prismaClient.restaurant.findUnique({
      where: {
        id: restaurantId,
      },
    })

    if (!restaurant) {
      throw new ResponseError(404, "Restaurant not found")
    }

    const updatedRestaurant = await prismaClient.restaurant.update({
      where: {
        id: restaurantId,
      },
      data: updateRequest,
    })

    return toRestaurantResponse(updatedRestaurant)
  }

  static async delete(restaurantId: number): Promise<RestaurantResponse> {
    const restaurant = await prismaClient.restaurant.findUnique({
      where: {
        id: restaurantId,
      },
    })

    if (!restaurant) {
      throw new ResponseError(404, "Restaurant not found")
    }

    await prismaClient.restaurant.delete({
      where: {
        id: restaurantId,
      },
    })

    return toRestaurantResponse(restaurant)
  }
}