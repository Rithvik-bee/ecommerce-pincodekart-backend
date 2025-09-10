import { userService } from "./user.service.js";

export const userResolvers = {
  Mutation: {
    createUser: (_: any, { name, email }: { name: string; email: string }) =>
      userService.create(name, email),
  },
};
