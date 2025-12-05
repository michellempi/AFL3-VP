import { Customer } from "../../generated/prisma"

export interface CustomerResponse {
  id: number
  name: string
  phone_number: string
  created_at: Date
  updated_at: Date
}

export interface CustomerCreateRequest {
  name: string
  phone_number: string
}

export interface CustomerUpdateRequest {
  name?: string
  phone_number?: string
}

export function toCustomerResponse(prismaCustomer: Customer): CustomerResponse {
  return {
    id: prismaCustomer.id,
    name: prismaCustomer.name,
    phone_number: prismaCustomer.phone_number,
    created_at: prismaCustomer.created_at,
    updated_at: prismaCustomer.updated_at,
  }
}

export function toCustomerResponseList(prismaCustomers: Customer[]): CustomerResponse[] {
  return prismaCustomers.map((customer) => toCustomerResponse(customer))
}