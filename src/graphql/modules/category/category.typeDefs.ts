import { gql } from "graphql-tag";

export const categoryTypeDefs = gql`
  type Category {
    id: ID!
    name: String!
    description: String
    parentCategoryId: ID
    subcategories: [Category!]!
  }

  extend type Query {
    categories: [Category!]!
  }

  input CreateCategoryInput {
    id: ID
    name: String!
    description: String
    parentCategoryId: ID
  }

  extend type Mutation {
    createCategory(input: CreateCategoryInput!): Category!
  }
`;
