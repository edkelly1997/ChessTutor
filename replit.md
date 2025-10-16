# Wooden Chess Board Web Application

## Overview

A beautiful wooden chess board web application featuring classic aesthetics with modern web polish. The application provides an interactive chess board with piece movement validation, elegant wooden theming, and a responsive design that works across devices. Built with React, TypeScript, and Express, it emphasizes timeless visual design inspired by premium chess platforms like Chess.com and Lichess.org.

## Recent Changes

### October 16, 2025 - Complete Chess Rules Implementation & Analysis Features
- ✅ Implemented check detection with visual indicator showing "- Check!" in red
- ✅ Implemented checkmate detection with proper game end handling
- ✅ Implemented stalemate detection
- ✅ Implemented castling (kingside and queenside) with all rule restrictions
- ✅ Added game state tracking for moved pieces (king and rooks)
- ✅ Fixed move validation to prevent moves that leave king in check
- ✅ Fixed pawn attack detection for empty squares (critical for castling validation)
- ✅ Added UI feedback for game results (winner display and reason)
- ✅ All chess rules fully enforced and tested
- ✅ **Enhanced Stockfish API Integration** - Comprehensive chess engine analysis
  - FEN (Forsyth-Edwards Notation) generator for board state
  - Real-time position evaluation with advantage score (+/- format)
  - Mate detection (shows "M+5" for mate in 5 moves, etc.)
  - Best move suggestion in algebraic notation
  - Continuation line showing next 5 moves (skips first move to avoid duplication)
  - Automatic evaluation updates after each move (with caching)
  - Non-blocking API calls with loading states
  - **Evaluation trend indicator** - Shows whether position is improving/worsening
    - Green up arrow for improvements (White's advantage increasing)
    - Red down arrow for deteriorations (White's advantage decreasing)
    - Horizontal line for stable positions (< 0.1 pawn change)
    - Properly handles mate score improvements (e.g., M+5 → M+3)
- ✅ **Improved UI Layout** - Side-by-side board and analysis panel
  - Chess board positioned on the left with centered alignment
  - Right-side analysis panel (sticky on desktop) showing:
    - Current turn and move number
    - Position evaluation score with trend indicator
    - Best move and continuation
    - API status (Evaluating/Ready/Error)
  - Responsive grid layout (stacks vertically on mobile, side-by-side on desktop)
  - Check indicator moved to above the board
- ✅ **Arrow Drawing Feature** - Visual move planning tool
  - **Desktop**: Right-click and drag from one square to another to draw an arrow
  - **Mobile**: Touch and drag from one square to another to draw an arrow
  - Multiple arrows can be drawn simultaneously for complex analysis
  - Draw the same arrow again to remove it (toggle behavior)
  - All arrows automatically clear when a move is made
  - Click anywhere to manually clear all arrows
  - Orange semi-transparent arrows with proper arrowheads
  - SVG-based rendering for crisp display at any zoom level
- ✅ **Enhanced Interaction Model** - Improved piece movement and UI controls
  - **Drag-only piece movement** - Pieces can only be moved by clicking and dragging to another square
    - Click-to-move is disabled to prevent accidental moves
    - Pieces show valid move indicators when selected (on mousedown)
    - Move executes only when dragging to a different square
  - **Right-click drag-only arrows** - Arrows require holding right mouse button while dragging
    - Two-click arrow creation is disabled for more precise control
    - Prevents accidental arrow creation
  - **Right-click to deselect** - Single right-click on selected piece clears selection
    - Deselects the piece and hides valid move indicators
    - Provides quick way to cancel a move without dragging
  - **Improved square label visibility** - Coordinate labels adapt to square color
    - Dark text (#333) on light squares for better contrast
    - White text on dark squares for optimal readability
    - Higher opacity (80%) for clearer visibility
- ✅ **Best Move Arrow Visualization** - Computer suggestion displayed on board
  - **Green/blue arrow** shows Stockfish's recommended best move
  - Parses algebraic notation (e.g., "e2e4") to board coordinates automatically
  - **Toggle button** to show/hide the best move arrow independently
  - Automatically disables when no suggestion available or game is over
  - Arrow clears on API errors to prevent stale suggestions
  - Renders alongside user-drawn orange arrows without interference
- ✅ **Analysis Panel Toggle** - Collapsible analysis section for cleaner UI
  - **Dedicated toggle button** to show/hide the entire analysis panel
  - Analysis panel displays on right side (desktop) or below board (mobile)
  - Responsive design maintains usability when hidden
  - Useful for focused gameplay without distractions
- ✅ **Enhanced Layout Alignment** - Improved visual cohesion
  - Flexbox-based responsive layout with tighter spacing
  - Analysis panel top aligns with chess board top on desktop
  - Smooth transitions between mobile and desktop layouts
  - Control buttons positioned above board for easy access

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
- Complete piece movement rules for all piece types (pawn, rook, knight, bishop, queen, king)
- Board state management with position tracking
- Move highlighting and valid move indicators
- **Check detection** - identifies when a king is under attack
- **Checkmate detection** - detects when a player has no legal moves while in check
- **Stalemate detection** - detects when a player has no legal moves but is not in check
- **Castling** - kingside and queenside castling with full rule enforcement:
  - King and rook must not have moved
  - Path between king and rook must be clear
  - King cannot be in check, pass through check, or castle into check
  - Proper detection of pawn attacks on empty squares
- **Self-check prevention** - players cannot make moves that leave their own king in check
- **Game state tracking** - tracks which pieces have moved for castling validation
- **Turn management** - enforces alternating white/black turns
- **Game end handling** - displays winner and reason (checkmate/stalemate)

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