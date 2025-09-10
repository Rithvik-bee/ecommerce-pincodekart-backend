import { GQLContext } from "../../context";
import { orderService } from "./order.services.js";

export const orderResolvers = {
  Query: {
    orders: (_: any, { skip, take }: { skip?: number; take?: number }) => orderService.list(skip, take),
  },
  Mutation: {
    createOrder: (_: any, { input }: any) => orderService.create(input),
  },
  Order: {
    user: (parent: any, _args: any, { prisma }: GQLContext) =>
      prisma.user.findUnique({ where: { id: parent.userId } }),
    products: (parent: any, _args: any, { prisma }: GQLContext) =>
      prisma.product.findMany({ where: { id: { in: parent.productIds } } }),
  },
};
