import { GQLContext } from "../../context";
import { productService } from "./product.service.js";

export const productResolvers = {
  Query: {
    products: (_: any, { skip, take }: { skip?: number; take?: number }) =>
      productService.list(skip, take),
    product: (_: any, { id }: { id: string }) => productService.byId(id),
  },
  Mutation: {
    createProduct: (_: any, { input }: any) => productService.create(input),
  },
  Product: {
    category: (parent: any, _args: any, { prisma }: GQLContext) =>
      prisma.category.findUnique({ where: { id: parent.categoryId } }),
    relatedProducts: (parent: any, _args: any, { prisma }: GQLContext) => {
      const productIds: string[] = parent.relatedProducts ?? [];
      if (!productIds.length) return [];
      return prisma.product.findMany({ where: { id: { in: productIds } } });
    },
  },
};
