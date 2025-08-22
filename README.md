# StoreRank - Store Rating Platform

A full-stack web application for rating and discovering stores, built with React, Express.js, and PostgreSQL. The platform allows users to browse stores, rate them, and provides administrative features for managing users and stores.

## Features

- **User Authentication**: Register and login with role-based access (admin, owner, user)
- **Store Management**: Browse, search, and manage stores with categories
- **Rating System**: Rate stores with 1-5 stars and write detailed reviews
- **Admin Dashboard**: Comprehensive admin panel for user and store management
- **Owner Dashboard**: Store owners can manage their stores and view ratings
- **Responsive Design**: Mobile-friendly design with Material Design principles

## User Roles

- **Regular Users**: Can rate stores and write reviews
- **Store Owners**: Can manage their stores and view ratings/reviews
- **Administrators**: Full system access including user and store management

## Tech Stack

### Frontend
- React with TypeScript
- Vite (build tool and dev server)
- Wouter (routing)
- TanStack React Query (state management)
- Shadcn/UI + Tailwind CSS (styling)
- React Hook Form + Zod (form validation)

### Backend
- Express.js with TypeScript
- Drizzle ORM + PostgreSQL
- Passport.js (authentication)
- Express sessions
- bcrypt (password hashing)

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- PostgreSQL database

### Environment Variables
Create a `.env` file in the root directory with the following variables:

```env
DATABASE_URL=postgresql://username:password@localhost:5432/storerank
SESSION_SECRET=your-secret-key-here
PORT=5000
NODE_ENV=development
