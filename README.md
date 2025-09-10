# Ecommerce PinCodeKart - Backend API

A robust, scalable ecommerce backend built with modern technologies and clean architecture principles. This project demonstrates production-level code organization, separation of concerns, and maintainable software design patterns.

## 🏗️ Architecture Overview

This backend follows a **modular, layered architecture** that separates business logic, data access, and API concerns. The structure is designed for scalability, maintainability, and team collaboration.

### Core Design Principles

- **Separation of Concerns**: Each layer has a single responsibility
- **Modular Design**: Features are organized into independent modules
- **Type Safety**: Full TypeScript implementation with strict typing
- **Database Abstraction**: Clean data access layer with Prisma ORM
- **GraphQL-First**: Modern API design with type-safe queries and mutations

## 📁 Project Structure

```
backend/
├── src/
│   ├── config/           # Environment and configuration management
│   │   └── env.ts        # Centralized environment variables
│   ├── db/               # Database layer
│   │   └── prisma.ts     # Prisma client configuration
│   ├── graphql/          # GraphQL API layer
│   │   ├── context.ts    # Request context and dependency injection
│   │   ├── schema.ts     # Schema composition and exports
│   │   └── modules/      # Feature-based modules
│   │       ├── user/     # User management module
│   │       ├── product/  # Product catalog module
│   │       ├── category/ # Category management module
│   │       └── order/    # Order processing module
│   ├── index.ts          # Application entry point
│   └── seed.ts           # Database seeding utilities
├── prisma/
│   └── schema.prisma     # Database schema definition
├── package.json          # Dependencies and scripts
└── tsconfig.json         # TypeScript configuration
```

## 🔧 Technology Stack

- **Runtime**: Node.js with TypeScript
- **API**: GraphQL with Apollo Server
- **Database**: MongoDB with Prisma ORM
- **Framework**: Express.js
- **Development**: Hot reload with ts-node-dev

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- MongoDB database
- npm or yarn package manager

### Installation

1. **Clone and navigate to the project**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment setup**
   ```bash
   cp .env.example .env
   # Edit .env with your database URL and other configurations
   ```

4. **Database setup**
   ```bash
   npm run prisma:generate
   npm run prisma:push
   ```

5. **Seed the database (optional)**
   ```bash
   npm run seed
   ```

6. **Start development server**
   ```bash
   npm run dev
   ```

The GraphQL API will be available at `http://localhost:4000/graphql`

## 🏛️ Architecture Deep Dive

### Module-Based Organization

Each feature is organized as a self-contained module with three core files:

```
modules/[feature]/
├── [feature].typeDefs.ts    # GraphQL schema definitions
├── [feature].resolvers.ts   # GraphQL resolvers (API handlers)
└── [feature].service.ts     # Business logic layer
```

This pattern ensures:
- **Clear boundaries** between features
- **Easy testing** of individual components
- **Simple maintenance** and updates
- **Team collaboration** without conflicts

### Data Flow Architecture

```
Client Request → GraphQL Resolver → Service Layer → Database Layer → Response
```

1. **GraphQL Resolvers**: Handle incoming requests and validate input
2. **Service Layer**: Contains business logic and data processing
3. **Database Layer**: Manages data persistence with Prisma
4. **Context**: Provides shared dependencies and request state

### Database Design

The schema follows **relational principles** even with MongoDB:

- **User Management**: User accounts with order history
- **Category Hierarchy**: Self-referencing categories for flexible organization
- **Product Catalog**: Products linked to categories with related product suggestions
- **Order Processing**: Order tracking with user relationships

## 🔌 API Documentation

### Core Entities

#### Users
- Create and manage user accounts
- Track order history
- User authentication (extensible)

#### Products
- Product catalog management
- Stock tracking
- Category relationships
- Related product suggestions

#### Categories
- Hierarchical category structure
- Parent-child relationships
- Flexible product organization

#### Orders
- Order creation and tracking
- User order history
- Product quantity management

### GraphQL Schema Examples

```graphql
# Query products with pagination
query GetProducts($skip: Int, $take: Int) {
  products(skip: $skip, take: $take) {
    id
    name
    price
    stock
    category {
      name
    }
  }
}

# Create a new product
mutation CreateProduct($input: CreateProductInput!) {
  createProduct(input: $input) {
    id
    name
    price
    stock
  }
}
```

## 🛠️ Development Workflow

### Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run start` - Start production server
- `npm run seed` - Populate database with sample data
- `npm run prisma:generate` - Generate Prisma client
- `npm run prisma:push` - Push schema changes to database

### Code Quality Standards

- **TypeScript**: Strict type checking enabled
- **ES Modules**: Modern JavaScript module system
- **Consistent Naming**: Clear, descriptive variable and function names
- **Error Handling**: Proper error management throughout the application
- **Documentation**: Self-documenting code with clear structure

## 🔒 Production Considerations

### Security Features

- Environment variable management
- Input validation through GraphQL schema
- Database connection security
- CORS configuration

### Performance Optimizations

- Database indexing through Prisma
- Efficient GraphQL queries
- Connection pooling
- Modular loading for better memory usage

### Scalability Design

- Horizontal scaling ready
- Database abstraction layer
- Stateless application design
- Microservice-ready architecture

## 🧪 Testing Strategy

The architecture supports comprehensive testing:

- **Unit Tests**: Individual service functions
- **Integration Tests**: Database operations
- **API Tests**: GraphQL endpoint testing
- **End-to-End Tests**: Complete user workflows

## 📈 Monitoring and Logging

Built-in support for:
- Request/response logging
- Error tracking
- Performance monitoring
- Database query analysis

## 🤝 Contributing

This project follows industry best practices for team development:

1. **Feature Branches**: Each feature in its own module
2. **Code Reviews**: Clear separation makes reviews easier
3. **Documentation**: Self-documenting architecture
4. **Testing**: Comprehensive test coverage possible

## 🎯 Why This Architecture?

### For Developers
- **Easy Onboarding**: Clear structure helps new team members
- **Maintainable**: Changes are isolated to specific modules
- **Testable**: Each layer can be tested independently
- **Debuggable**: Clear data flow makes troubleshooting simple

### For Production
- **Scalable**: Can handle growing user base and feature set
- **Reliable**: Separation of concerns reduces failure points
- **Performant**: Optimized database queries and efficient code
- **Secure**: Proper input validation and error handling

### For Business
- **Fast Development**: New features can be added quickly
- **Quality Assurance**: Architecture prevents common bugs
- **Team Productivity**: Multiple developers can work simultaneously
- **Future-Proof**: Easy to extend and modify as requirements change

---

This backend represents a **production-ready foundation** for modern ecommerce applications. The clean architecture, comprehensive documentation, and industry best practices make it suitable for enterprise-level development and team collaboration.

**Built with attention to detail, designed for the future.**
j