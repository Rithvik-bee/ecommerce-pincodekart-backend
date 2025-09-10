import express from "express";
import cors from "cors";
import pkg from "body-parser";
const { json } = pkg;
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@apollo/server/express4";
import { typeDefs, resolvers } from "./graphql/schema.js";
import { createContext } from "./graphql/context.js";
import { PORT } from "./config/env.js";

async function start() {
  const app = express();
  app.use(cors());
  app.use(json());

  const server = new ApolloServer({ typeDefs, resolvers });
  await server.start();

  app.use("/graphql", expressMiddleware(server, { context: async () => createContext() }));

  app.listen(PORT, () => console.log(`🚀 GraphQL ready at http://localhost:${PORT}/graphql`));
}
start();
