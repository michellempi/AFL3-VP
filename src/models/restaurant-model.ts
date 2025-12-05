import { Restaurant } from "../../generated/prisma"

export interface RestaurantResponse {
  id: number
  name: string
  description: string
  is_open: boolean
  created_at: Date
  updated_at: Date
}

export interface RestaurantCreateRequest {
  name: string
  description: string
  is_open?: boolean
}

export interface RestaurantUpdateRequest {
  name?: string
  description?: string
  is_open?: boolean
}

export function toRestaurantResponse(prismaRestaurant: Restaurant): RestaurantResponse {
  return {
    id: prismaRestaurant.id,
    name: prismaRestaurant.name,
    description: prismaRestaurant.description,
    is_open: prismaRestaurant.is_open,
    created_at: prismaRestaurant.created_at,
    updated_at: prismaRestaurant.updated_at,
  }
}

export function toRestaurantResponseList(prismaRestaurants: Restaurant[]): RestaurantResponse[] {
  return prismaRestaurants.map((restaurant) => toRestaurantResponse(restaurant))
}