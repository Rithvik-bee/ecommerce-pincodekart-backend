import { prisma } from "../../../db/prisma.js";

export const categoryService = {
  list() {
    return prisma.category.findMany();
  },
  create(input: { id?: string; name: string; description?: string; parentCategoryId?: string }) {
    const id = input.id ?? input.name.toLowerCase().replace(/\s+/g, "-");
    return prisma.category.create({
      data: {
        id,
        name: input.name,
        description: input.description ?? null,
        parentCategoryId: input.parentCategoryId ?? null,
      },
    });
  },
};
