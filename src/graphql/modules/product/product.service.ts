import { prisma } from "../../../db/prisma.js";

export const productService = {
  list(skip = 0, take = 50) {
    return prisma.product.findMany({ skip, take, orderBy: { name: "asc" } });
  },
  byId(id: string) {
    return prisma.product.findUnique({ where: { id } });
  },
  async create(input: {
    name: string; price: number; stock: number; categoryId: string; relatedProductIds?: string[];
  }) {
    const cat = await prisma.category.findUnique({ where: { id: input.categoryId } });
    if (!cat) throw new Error("Invalid categoryId");
    return prisma.product.create({
      data: {
        name: input.name,
        price: input.price,
        stock: input.stock,
        categoryId: input.categoryId,
        relatedProducts: input.relatedProductIds ?? [],
      },
    });
  },
};
