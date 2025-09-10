import { prisma } from "../../../db/prisma.js";

function tally(ids: string[]) {
  const m: Record<string, number> = {};
  for (const id of ids) m[id] = (m[id] || 0) + 1;
  return m;
}

export const orderService = {
  list(skip = 0, take = 50) {
    return prisma.order.findMany({ skip, take, orderBy: { createdAt: "desc" } });
  },

  async create(input: { userId: string; productIds: string[] }) {
    if (!input.productIds?.length) throw new Error("productIds cannot be empty");

    const user = await prisma.user.findUnique({ where: { id: input.userId } });
    if (!user) throw new Error("Invalid userId");

    const counts = tally(input.productIds);
    const ids = Object.keys(counts);

    const products = await prisma.product.findMany({ where: { id: { in: ids } } });
    if (products.length !== ids.length) throw new Error("One or more productIds are invalid");

    // stock check
    for (const p of products) {
      const need = counts[p.id];
      if (p.stock < need) throw new Error(`Insufficient stock for '${p.name}'. Need ${need}, have ${p.stock}`);
    }

    // total
    const totalAmount = products.reduce((sum, p) => sum + p.price * counts[p.id], 0);

    // decrement stock (best-effort)
    for (const p of products) {
      await prisma.product.update({ where: { id: p.id }, data: { stock: { decrement: counts[p.id] } } });
    }

    // create order
    return prisma.order.create({
      data: { userId: input.userId, productIds: input.productIds, totalAmount },
    });
  },
};
