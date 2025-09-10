import { prisma } from "./db/prisma.js";

async function main() {
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.user.deleteMany();

  // Create user
  const user = await prisma.user.create({ 
    data: { name: "rithvik", email: "rithvik@gmail.com" } 
  })
  // Create categories with specific IDs as per task requirements
  await prisma.category.createMany({
    data: [
      { id: "cat1", name: "Footwear", description: "Shoes and sandals" },
      { id: "cat2", name: "Accessories", description: "Socks, laces, and more" },
      { id: "cat3", name: "Sports Gear", description: "Water bottles, bags" }
    ]
  });

  // Create products with related products as product IDs
  const shoes = await prisma.product.create({
    data: {
      name: "Running Shoes",
      price: 59.99,
      stock: 100,
      categoryId: "cat1",
      relatedProducts: []
    }
  });
  
  const socks = await prisma.product.create({
    data: {
      name: "Sports Socks",
      price: 9.99,
      stock: 200,
      categoryId: "cat2",
      relatedProducts: []
    }
  });
  
  const bottle = await prisma.product.create({
    data: {
      name: "Water Bottle",
      price: 14.99,
      stock: 150,
      categoryId: "cat3",
      relatedProducts: []
    }
  });

  // Update related products with actual product IDs
  await prisma.product.update({
    where: { id: shoes.id },
    data: { relatedProducts: [socks.id] }
  });
  
  await prisma.product.update({
    where: { id: socks.id },
    data: { relatedProducts: [shoes.id] }
  });

  // Create sample orders
  if (shoes && socks) {
    await prisma.order.create({
      data: {
        userId: user.id,
        productIds: [shoes.id, socks.id],
        totalAmount: shoes.price + socks.price
      }
    });
  }

  console.log("✅ Database seeded successfully!");
  console.log("📊 Created:");
  console.log("- 1 User");
  console.log("- 3 Categories (cat1, cat2, cat3)");
  console.log("- 3 Products");
  console.log("- 1 Order");
  console.log("🔗 GraphQL API available at: http://localhost:4000/graphql");
}

main().finally(() => prisma.$disconnect());
