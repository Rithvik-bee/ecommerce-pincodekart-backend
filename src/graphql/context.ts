import { prisma } from "../db/prisma.js";

export type GQLContext = {
  prisma: typeof prisma;
  user?: { id: string } | null; // optional auth placeholder
};

export function createContext(): GQLContext {
  return {
    prisma,
    user: null,
  };
}
