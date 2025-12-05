# Global Vaccination Initiatives Tracker

## Overview

A healthcare data management application for tracking and managing global vaccination campaigns. The system enables users to monitor vaccination initiatives across different regions, record vaccination events, and analyze campaign progress through an interactive dashboard. Built with a focus on data density and clarity, following Material Design principles optimized for healthcare applications.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- React with TypeScript for type-safe component development
- Wouter for lightweight client-side routing
- TanStack Query (React Query) for server state management and data fetching
- shadcn/ui component library built on Radix UI primitives
- Tailwind CSS for styling with custom design system

**Design System:**
- Material Design-inspired approach optimized for data-heavy healthcare interfaces
- Custom color system with HSL-based theming supporting light/dark modes
- Typography system using Inter/Roboto with specific sizing for headings (2.5rem-1.25rem), data displays (1.125rem), and labels (0.875rem)
- Consistent spacing scale using Tailwind units (2, 4, 6, 8)
- Component padding standards (p-4, p-6, p-8) for visual hierarchy

**State Management:**
- TanStack Query for remote data caching with infinite stale time and disabled refetching
- Local component state via React hooks
- Form state managed by React Hook Form with Zod validation
- Toast notifications for user feedback

**Routing Strategy:**
- Three main routes: Dashboard (/), Campaigns (/campaigns), Data Entry (/data-entry)
- Client-side navigation without page reloads
- Fallback 404 page for undefined routes

### Backend Architecture

**Server Framework:**
- Express.js as the HTTP server
- Node.js with TypeScript for type safety
- RESTful API design pattern

**API Endpoints:**
- GET /api/campaigns - Retrieve all campaigns
- GET /api/campaigns/:id - Retrieve single campaign
- POST /api/campaigns - Create new campaign
- PATCH /api/campaigns/:id - Update campaign
- DELETE /api/campaigns/:id - Remove campaign
- POST /api/vaccination-records - Record vaccination events

**Data Layer:**
- Storage abstraction through IStorage interface
- DatabaseStorage implementation using Drizzle ORM
- Separation of concerns between routes, storage, and database

**Build System:**
- Vite for frontend bundling with HMR in development
- esbuild for server bundling with selective dependency bundling
- Two-stage build: client assets first, then server bundle
- Production builds serve static files from Express

### Data Models

**Users Table:**
- UUID primary key
- Username (unique)
- Password (hashed)

**Campaigns Table:**
- UUID primary key
- Name, region, country, vaccine type
- Target population and doses administered (integers)
- Start/end dates
- Status enum: active, completed, paused, planned
- Optional description
- Creation timestamp

**Vaccination Records Table:**
- UUID primary key
- Foreign key to campaigns (cascade delete)
- Date, location, doses given
- Healthcare workers count
- Optional notes
- Creation timestamp

**Relationships:**
- One-to-many: Campaign to Vaccination Records
- Enforced through foreign key constraints with cascade deletion

### Database Schema

**ORM Choice:**
- Drizzle ORM for type-safe database operations
- Schema-first approach with TypeScript definitions
- Drizzle-Zod integration for runtime validation

**Schema Validation:**
- Zod schemas generated from Drizzle table definitions
- Insert schemas for request validation
- Type inference from schema to ensure consistency

**Migration Strategy:**
- Drizzle Kit for schema migrations
- Migrations stored in /migrations directory
- Push command for schema synchronization

## External Dependencies

### UI Component Library
- **shadcn/ui**: Customizable component collection built on Radix UI primitives
- **Radix UI**: Unstyled, accessible component primitives (dialogs, dropdowns, forms, tooltips, etc.)
- **Lucide React**: Icon library for consistent iconography

### Form Management
- **React Hook Form**: Performance-optimized form state management
- **@hookform/resolvers**: Validation resolver integration
- **Zod**: Schema validation for forms and API data

### Database & ORM
- **PostgreSQL**: Primary relational database (configured via DATABASE_URL)
- **Drizzle ORM**: Type-safe database toolkit
- **node-postgres (pg)**: PostgreSQL client for Node.js
- **Drizzle Kit**: CLI for migrations and schema management

### Styling & Design
- **Tailwind CSS**: Utility-first CSS framework
- **class-variance-authority**: Type-safe component variant management
- **clsx & tailwind-merge**: Conditional className utilities

### Data Fetching & State
- **@tanstack/react-query**: Asynchronous state management with caching
- **date-fns**: Date manipulation and formatting utilities

### Development Tools
- **Vite**: Frontend build tool with fast HMR
- **tsx**: TypeScript execution for development and scripts
- **esbuild**: Fast JavaScript/TypeScript bundler
- **TypeScript**: Static type checking across the stack

### Session Management
- **express-session**: Session middleware for Express
- **connect-pg-simple**: PostgreSQL session store (infrastructure ready, not yet implemented in auth flow)