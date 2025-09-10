import { prisma } from "../../../db/prisma.js";
export const userService = {
  create(name: string, email: string) {
    return prisma.user.create({ data: { name, email } });
  },
};
