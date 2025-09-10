import { GQLContext } from "../../context";
import { categoryService } from "./category.service.js";

export const categoryResolvers = {
  Query: {
    categories: () => categoryService.list(),
  },
  Mutation: {
    createCategory: (_: any, { input }: any) => categoryService.create(input),
  },
  Category: {
    subcategories: (parent: any, _args: any, { prisma }: GQLContext) =>
      prisma.category.findMany({ where: { parentCategoryId: parent.id } }),
  },
};
