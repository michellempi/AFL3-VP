import { prismaClient } from "./src/util/database-utils"

async function main() {
  console.log("Start seeding...")

  // Create Customers
  const customer1 = await prismaClient.customer.create({
    data: {
      name: "John Doe",
      phone_number: "081234567890",
    },
  })

  const customer2 = await prismaClient.customer.create({
    data: {
      name: "Jane Smith",
      phone_number: "081234567891",
    },
  })

  const customer3 = await prismaClient.customer.create({
    data: {
      name: "Bob Johnson",
      phone_number: "081234567892",
    },
  })

  console.log("Customers created:", { customer1, customer2, customer3 })

  // Create Restaurants
  const restaurant1 = await prismaClient.restaurant.create({
    data: {
      name: "Pizza Palace",
      description: "Best pizza in town with authentic Italian recipes",
      is_open: true,
    },
  })

  const restaurant2 = await prismaClient.restaurant.create({
    data: {
      name: "Burger House",
      description: "Juicy burgers made with premium ingredients",
      is_open: true,
    },
  })

  const restaurant3 = await prismaClient.restaurant.create({
    data: {
      name: "Sushi Bar",
      description: "Fresh sushi and Japanese cuisine",
      is_open: false,
    },
  })

  console.log("Restaurants created:", { restaurant1, restaurant2, restaurant3 })

  // Create Orders
  const orderedAt1 = new Date()
  const eta1 = new Date(orderedAt1.getTime() + (3 * 10 + 10) * 60000) // 3 items

  const order1 = await prismaClient.order.create({
    data: {
      customer_id: customer1.id,
      restaurant_id: restaurant1.id,
      items_count: 3,
      ordered_at: orderedAt1,
      estimated_arrival_time: eta1,
    },
  })

  const orderedAt2 = new Date()
  const eta2 = new Date(orderedAt2.getTime() + (2 * 10 + 10) * 60000) // 2 items

  const order2 = await prismaClient.order.create({
    data: {
      customer_id: customer1.id,
      restaurant_id: restaurant2.id,
      items_count: 2,
      ordered_at: orderedAt2,
      estimated_arrival_time: eta2,
    },
  })

  const orderedAt3 = new Date()
  const eta3 = new Date(orderedAt3.getTime() + (5 * 10 + 10) * 60000) // 5 items

  const order3 = await prismaClient.order.create({
    data: {
      customer_id: customer2.id,
      restaurant_id: restaurant1.id,
      items_count: 5,
      ordered_at: orderedAt3,
      estimated_arrival_time: eta3,
    },
  })

  const orderedAt4 = new Date()
  const eta4 = new Date(orderedAt4.getTime() + (1 * 10 + 10) * 60000) // 1 item

  const order4 = await prismaClient.order.create({
    data: {
      customer_id: customer2.id,
      restaurant_id: restaurant2.id,
      items_count: 1,
      ordered_at: orderedAt4,
      estimated_arrival_time: eta4,
    },
  })

  const orderedAt5 = new Date()
  const eta5 = new Date(orderedAt5.getTime() + (4 * 10 + 10) * 60000) // 4 items

  const order5 = await prismaClient.order.create({
    data: {
      customer_id: customer3.id,
      restaurant_id: restaurant1.id,
      items_count: 4,
      ordered_at: orderedAt5,
      estimated_arrival_time: eta5,
    },
  })

  console.log("Orders created:", { order1, order2, order3, order4, order5 })

  console.log("Seeding finished!")
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prismaClient.$disconnect()
  })