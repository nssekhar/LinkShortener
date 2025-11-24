# LinkShort - URL Shortener Application

## Overview

LinkShort is a full-stack URL shortening service that allows users to create, manage, and track shortened links. The application provides a clean dashboard interface for viewing all links with click analytics, creating new short links with optional custom codes, and monitoring individual link performance.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18+ with TypeScript using Vite as the build tool and development server.

**Routing**: Wouter - a minimal client-side router that provides declarative routing without the overhead of React Router.

**State Management**: TanStack Query (React Query) for server state management, providing caching, background updates, and optimistic UI updates. No global client state management is used.

**UI Component Library**: Shadcn UI built on Radix UI primitives with custom Tailwind CSS styling. Uses a "New York" style variant with the Inter font family for UI elements and JetBrains Mono for code/URLs.

**Design System**: Linear-inspired system-based design emphasizing clarity, data-centricity, and functional efficiency. Follows specific typography scale (text-2xl for titles, text-sm for body, text-xs for metadata) and consistent spacing primitives (units of 2, 4, 6, 8).

**Form Handling**: React Hook Form with Zod schema validation via @hookform/resolvers for type-safe form validation.

**Styling**: Tailwind CSS with custom CSS variables for theming. Supports light mode with defined color tokens for primary, secondary, muted, accent, and destructive variants.

### Backend Architecture

**Runtime**: Node.js with TypeScript using ES modules.

**Web Framework**: Express.js providing RESTful API endpoints.

**Development Server**: Custom Vite middleware integration for HMR (Hot Module Replacement) during development. Production builds serve static files from dist/public.

**API Design**: REST architecture with the following endpoints:
- `GET /healthz` - Health check with uptime tracking
- `GET /api/links` - Retrieve all links
- `GET /api/links/:code` - Retrieve specific link by code
- `POST /api/links` - Create new shortened link
- `DELETE /api/links/:code` - Delete link
- `POST /api/clicks/:code` - Track click events
- `GET /:code` - Redirect endpoint for short links

**Storage Layer**: Repository pattern implementation (IStorage interface) with DatabaseStorage class. Supports generating random 6-8 character alphanumeric codes with uniqueness validation and automatic URL protocol normalization.

### Data Storage

**Database**: PostgreSQL accessed via Neon's serverless driver (@neondatabase/serverless) with WebSocket support.

**ORM**: Drizzle ORM for type-safe database queries and schema management. Schema migrations are handled via drizzle-kit.

**Database Schema**:
- **links table**: Stores shortened URL mappings
  - `id` (UUID, primary key)
  - `code` (varchar(8), unique) - The short code
  - `targetUrl` (text) - Original long URL
  - `clicks` (integer, default 0) - Click counter
  - `lastClickedAt` (timestamp, nullable) - Last access time
  - `createdAt` (timestamp, default now())

**Connection Management**: Connection pooling via pg Pool with WebSocket constructor configuration for Neon compatibility.

### Authentication & Authorization

No authentication or authorization mechanisms are currently implemented. All API endpoints are publicly accessible.

### Build & Deployment

**Development**: Separate dev server (index-dev.ts) with Vite middleware for HMR. Uses tsx for TypeScript execution without compilation.

**Production**: Two-stage build process:
1. Vite builds the frontend to dist/public
2. esbuild bundles the backend server to dist/index.js

**Environment Variables**: Requires DATABASE_URL for database connection.

**Type Safety**: Shared schema types between frontend and backend via @shared/schema, ensuring consistency across API boundaries.

## External Dependencies

### Core Framework Dependencies
- **React 18+**: Frontend UI framework
- **Express.js**: Backend web server
- **Vite**: Frontend build tool and dev server
- **TypeScript**: Type safety across the stack

### Database & ORM
- **@neondatabase/serverless**: PostgreSQL driver for Neon serverless database
- **drizzle-orm**: TypeScript ORM for database operations
- **drizzle-kit**: Schema migration and management tool
- **ws**: WebSocket library required for Neon connection

### UI Component Libraries
- **@radix-ui/***: Comprehensive set of headless UI primitives (accordion, alert-dialog, avatar, checkbox, dialog, dropdown-menu, label, popover, select, separator, slider, switch, tabs, toast, tooltip, etc.)
- **class-variance-authority**: Variant-based component styling
- **tailwindcss**: Utility-first CSS framework
- **cmdk**: Command menu component

### Form & Validation
- **react-hook-form**: Form state management
- **@hookform/resolvers**: Integrations for form validators
- **zod**: Schema validation library
- **drizzle-zod**: Generates Zod schemas from Drizzle tables

### State Management & Data Fetching
- **@tanstack/react-query**: Server state management with caching

### Routing
- **wouter**: Lightweight client-side router

### Utilities
- **date-fns**: Date formatting and manipulation
- **clsx**: Conditional className utility
- **nanoid**: Unique ID generation

### Development Tools
- **@replit/vite-plugin-runtime-error-modal**: Dev error overlay
- **@replit/vite-plugin-cartographer**: Replit integration
- **@replit/vite-plugin-dev-banner**: Development banner
- **esbuild**: Backend bundler for production

### Fonts
- **Google Fonts**: Inter (UI) and JetBrains Mono (monospace for codes/URLs)