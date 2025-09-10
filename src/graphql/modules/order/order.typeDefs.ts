import { gql } from "graphql-tag";

export const orderTypeDefs = gql`
  type Order {
    id: ID!
    user: User!
    products: [Product!]!
    totalAmount: Float!
    createdAt: String!
  }

  extend type Query {
    orders(skip: Int = 0, take: Int = 50): [Order!]!
  }

  input CreateOrderInput {
    userId: ID!
    productIds: [ID!]!
  }

  extend type Mutation {
    createOrder(input: CreateOrderInput!): Order!
  }
`;
