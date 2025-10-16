# Wooden Chess Board Web Application

## Overview

A beautiful wooden chess board web application featuring classic aesthetics with modern web polish. The application provides an interactive chess board with piece movement validation, elegant wooden theming, and a responsive design that works across devices. Built with React, TypeScript, and Express, it emphasizes timeless visual design inspired by premium chess platforms like Chess.com and Lichess.org.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- **React 18** with TypeScript for type-safe component development
- **Vite** as the build tool and development server, providing fast HMR and optimized production builds
- **Wouter** for lightweight client-side routing

**UI Component Strategy**
- **shadcn/ui** component library using Radix UI primitives
- Components built with Tailwind CSS utility classes
- Centralized component configuration via `components.json` with "new-york" style preset
- Path aliases configured for clean imports (`@/`, `@shared/`, `@assets/`)

**State Management**
- **React Query (TanStack Query)** for server state management and data fetching
- Custom query client configuration with disabled automatic refetching for stable chess game state
- Local component state for chess board position and game logic

**Styling Approach**
- **Tailwind CSS** with custom wooden chess theme
- Design system defined in `design_guidelines.md` with specific color palettes for light/dark modes
- Custom CSS variables for theming in `index.css`
- Google Fonts integration: Cinzel (serif headers) and Inter (UI text)
- Support for both light and dark themes with localStorage persistence

**Chess Game Logic**
- Custom chess move validation in `chessLogic.ts`
- Piece movement rules implemented for all piece types (pawn, rook, knight, bishop, queen, king)
- Board state management with position tracking
- Move highlighting and valid move indicators

### Backend Architecture

**Server Framework**
- **Express.js** with TypeScript for REST API endpoints
- Development and production build configurations using esbuild
- Middleware for JSON parsing and URL-encoded data
- Custom request/response logging middleware for API routes

**Development Environment**
- Vite middleware integration for HMR in development
- Separate production build process bundling server code with esbuild
- Environment-based configuration (NODE_ENV)

**Data Layer Interface**
- Abstract storage interface (`IStorage`) for database operations
- In-memory storage implementation (`MemStorage`) as default
- Designed to be swappable with persistent database implementations
- User CRUD operations defined (getUser, getUserByUsername, createUser)

### Data Storage

**Database Setup**
- **Drizzle ORM** configured for PostgreSQL dialect
- Schema definition in `shared/schema.ts` using Drizzle's schema builder
- **Neon Database** serverless PostgreSQL support via `@neondatabase/serverless`
- Migration system configured with `drizzle-kit`
- Database schema includes users table with UUID primary keys

**Schema Design**
- Users table with username/password fields
- Zod schema validation using `drizzle-zod` for type-safe inserts
- Shared type definitions between client and server

**Current State**
- Storage interface ready but using in-memory implementation
- Database connection configured but not actively used in routes
- Chess game state is client-side only (no persistence)

### External Dependencies

**UI & Styling**
- Radix UI component primitives (20+ components including Dialog, Dropdown, Popover, etc.)
- Tailwind CSS with PostCSS for style processing
- class-variance-authority for variant-based component styling
- Embla Carousel for potential carousel functionality
- Lucide React for icon components

**Form & Validation**
- React Hook Form with Hookform Resolvers
- Zod for runtime type validation
- date-fns for date manipulation

**Database & ORM**
- Drizzle ORM for database operations
- Neon Database serverless driver
- connect-pg-simple for PostgreSQL session storage (configured but not currently used)

**Development Tools**
- TypeScript for type safety across the stack
- Vite plugins: runtime error overlay, Replit cartographer, dev banner
- ESBuild for server-side bundling

**Key Design Decisions**
- Monorepo structure with shared types between client and server
- Component-first architecture with reusable UI primitives
- Chess logic implemented client-side for immediate feedback
- Prepared for future multiplayer/persistence features with database schema
- Theme system supporting both classic wooden aesthetics and dark mode