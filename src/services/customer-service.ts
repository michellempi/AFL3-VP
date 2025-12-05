import { prismaClient } from "../util/database-utils"
import { ResponseError } from "../error/response-error"
import { 
  CustomerCreateRequest, 
  CustomerUpdateRequest, 
  CustomerResponse, 
  toCustomerResponse, 
  toCustomerResponseList 
} from "../models/customer-model"
import { Validation } from "../validations/validation"
import { CustomerValidation } from "../validations/customer-validation"

export class CustomerService {
  static async create(request: CustomerCreateRequest): Promise<CustomerResponse> {
    const createRequest = Validation.validate(CustomerValidation.CREATE, request)

    const customer = await prismaClient.customer.create({
      data: {
        name: createRequest.name,
        phone_number: createRequest.phone_number,
      },
    })

    return toCustomerResponse(customer)
  }

  static async getById(customerId: number): Promise<CustomerResponse> {
    const customer = await prismaClient.customer.findUnique({
      where: {
        id: customerId,
      },
    })

    if (!customer) {
      throw new ResponseError(404, "Customer not found")
    }

    return toCustomerResponse(customer)
  }

  static async getAll(): Promise<CustomerResponse[]> {
    const customers = await prismaClient.customer.findMany()
    return toCustomerResponseList(customers)
  }

  static async update(customerId: number, request: CustomerUpdateRequest): Promise<CustomerResponse> {
    const updateRequest = Validation.validate(CustomerValidation.UPDATE, request)

    const customer = await prismaClient.customer.findUnique({
      where: {
        id: customerId,
      },
    })

    if (!customer) {
      throw new ResponseError(404, "Customer not found")
    }

    const updatedCustomer = await prismaClient.customer.update({
      where: {
        id: customerId,
      },
      data: updateRequest,
    })

    return toCustomerResponse(updatedCustomer)
  }

  static async delete(customerId: number): Promise<CustomerResponse> {
    const customer = await prismaClient.customer.findUnique({
      where: {
        id: customerId,
      },
    })

    if (!customer) {
      throw new ResponseError(404, "Customer not found")
    }

    await prismaClient.customer.delete({
      where: {
        id: customerId,
      },
    })

    return toCustomerResponse(customer)
  }
}