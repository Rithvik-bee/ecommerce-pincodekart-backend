import { gql } from "graphql-tag";

import { productTypeDefs } from "./modules/product/product.typeDefs.js";
import { productResolvers } from "./modules/product/product.resolvers.js";

import { categoryTypeDefs } from "./modules/category/category.typeDefs.js";
import { categoryResolvers } from "./modules/category/category.resolvers.js";

import { userTypeDefs } from "./modules/user/user.typeDefs.js";
import { userResolvers } from "./modules/user/user.resolvers.js";

import { orderTypeDefs } from "./modules/order/order.typeDefs.js";
import { orderResolvers } from "./modules/order/order.resolvers.js";

const base = gql`
  type Query { _empty: String }
  type Mutation { _empty: String }
`;

export const typeDefs = [
  base,
  userTypeDefs,
  categoryTypeDefs,
  productTypeDefs,
  orderTypeDefs,
];

export const resolvers = [
  userResolvers,
  categoryResolvers,
  productResolvers,
  orderResolvers,
];
