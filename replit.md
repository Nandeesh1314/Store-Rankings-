# Overview

StoreRank is a full-stack web application for rating and discovering stores. The platform allows users to browse stores by category, rate them with 1-5 stars, write detailed reviews, and provides role-based access for regular users, store owners, and administrators. The application features a responsive design with Material Design principles and comprehensive dashboards for different user types.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool and development server
- **Routing**: Wouter for lightweight client-side routing with protected routes for role-based access
- **State Management**: TanStack React Query for server state management and caching
- **UI Components**: Shadcn/UI component library built on Radix UI primitives with Tailwind CSS for styling
- **Form Handling**: React Hook Form with Zod for validation and type safety
- **Design System**: Custom CSS variables and Material Design-inspired color scheme with support for light/dark themes

## Backend Architecture
- **Runtime**: Node.js with Express.js framework using TypeScript
- **Authentication**: Passport.js with local strategy for username/password authentication
- **Session Management**: Express sessions with configurable session store (memory store for development)
- **Password Security**: bcrypt with scrypt for password hashing and secure comparison
- **API Design**: RESTful endpoints with role-based authorization middleware
- **Error Handling**: Centralized error handling with structured HTTP responses

## Data Layer
- **ORM**: Drizzle ORM for type-safe database operations and schema management
- **Database**: PostgreSQL with UUID primary keys and timestamp tracking
- **Schema Design**: 
  - Users table with role-based access (admin, owner, user)
  - Stores table with category grouping and rating aggregation
  - Ratings table with composite unique constraints to prevent duplicate ratings
  - Categories table for store classification with icon support
- **Migrations**: Drizzle Kit for database schema migrations and version control

## Role-Based Access Control
- **User Roles**: Three-tier system (admin, owner, user) with hierarchical permissions
- **Protected Routes**: Client-side route protection with role validation
- **API Authorization**: Middleware-based role checking for sensitive operations
- **Admin Dashboard**: Full system access for user and store management
- **Owner Dashboard**: Store management interface for business owners

## Code Organization
- **Monorepo Structure**: Shared schema definitions between client and server
- **Type Safety**: End-to-end TypeScript with Zod schemas for runtime validation
- **Component Architecture**: Modular React components with separation of concerns
- **Custom Hooks**: Reusable hooks for authentication, mobile detection, and toast notifications

# External Dependencies

## Core Technologies
- **@neondatabase/serverless**: PostgreSQL serverless driver for database connectivity
- **drizzle-orm**: Type-safe ORM with PostgreSQL dialect support
- **@tanstack/react-query**: Server state management with caching and synchronization
- **passport**: Authentication middleware with local strategy support
- **express-session**: Session management with configurable storage backends

## UI and Styling
- **@radix-ui/***: Comprehensive set of unstyled, accessible UI primitives
- **tailwindcss**: Utility-first CSS framework for responsive design
- **lucide-react**: Icon library with consistent SVG icons
- **class-variance-authority**: Utility for creating variant-based component APIs
- **embla-carousel-react**: Carousel component for image galleries

## Development Tools
- **vite**: Fast build tool with hot module replacement for development
- **tsx**: TypeScript execution engine for development server
- **esbuild**: Fast bundler for production builds
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay for Replit environment

## Form and Validation
- **react-hook-form**: Performant form library with minimal re-renders
- **@hookform/resolvers**: Resolver integration for external validation libraries
- **zod**: Schema validation library for runtime type checking
- **drizzle-zod**: Integration between Drizzle schemas and Zod validation

## Session Storage
- **connect-pg-simple**: PostgreSQL session store for production deployment
- **memorystore**: In-memory session store for development environment

## Utility Libraries
- **date-fns**: Modern date utility library for date formatting and manipulation
- **clsx**: Utility for constructing className strings conditionally
- **cmdk**: Command palette component for search functionality