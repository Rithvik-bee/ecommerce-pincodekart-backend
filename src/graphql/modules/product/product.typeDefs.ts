import { gql } from "graphql-tag";

export const productTypeDefs = gql`
  type Product {
    id: ID!
    name: String!
    price: Float!
    stock: Int!
    categoryId: ID!
    category: Category!
    relatedProducts: [Product!]!
  }

  extend type Query {
    products(skip: Int = 0, take: Int = 50): [Product!]!
    product(id: ID!): Product
  }

  input CreateProductInput {
    name: String!
    price: Float!
    stock: Int!
    categoryId: ID!
    relatedProductIds: [ID!] = []
  }

  extend type Mutation {
    createProduct(input: CreateProductInput!): Product!
  }
`;
