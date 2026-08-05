# MOBIL ZONE - Affiliate Marketing Platform

MOBIL ZONE is a premium, high-performance affiliate marketing platform built with Next.js, TypeScript, Tailwind CSS, and MongoDB.

## Features (Phase 1)
- Next.js (App Router) Architecture
- MongoDB Database integration via Mongoose
- Secure JWT Authentication with refresh tokens
- bcrypt Password Hashing
- Modular models for Users, Products, Categories, Brands, Affiliate Networks, Blogs, and ClickTracking
- REST APIs (Next.js Route Handlers)
- Mock Cloudinary Integration

## Folder Structure
```
/app          # Next.js App Router (Pages & API routes)
/components   # Reusable UI components
/layouts      # Layout wrappers
/lib          # Core library files (DB connection)
/config       # Configuration files
/hooks        # Custom React hooks
/services     # External services (API calls)
/middleware   # Next.js Middleware (Auth protection)
/models       # Mongoose Schemas
/types        # TypeScript Definitions
/context      # React Context Providers
/public       # Static Assets
/styles       # Global CSS
/utils        # Utility functions (Auth, Cloudinary mock)
/scripts      # Helper scripts (Seed admin)
```

## Installation Guide
1. Clone the repository
2. Install dependencies: `npm install`
3. Copy `.env.example` to `.env` and configure your environment variables (MongoDB URI, JWT Secrets).
4. Run the development server: `npm run dev`

## Database Setup & Admin Seeding
To seed the initial admin account, run:
```bash
npm install -g ts-node
ts-node scripts/seed.ts
```
Admin Login:
- Username: `MOMINULADMIN`
- Password: `[Check provided secure credentials]`

## API Documentation
- `POST /api/auth/login`: Authenticate and receive JWT access/refresh tokens.

## Production Build
To create a production build:
```bash
npm run build
npm run start
```
