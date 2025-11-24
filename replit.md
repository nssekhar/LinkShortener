# LinkShort - URL Shortener Application

## Project Status

✅ **FULLY FUNCTIONAL** - All endpoints tested and working

### Features Implemented
- Create short links with custom or auto-generated 6-8 character codes
- View all links with click analytics
- Track individual link performance (clicks, last accessed time)
- Redirect and auto-increment click counter
- Delete links
- URL validation and normalization (auto-adds https:// if missing)
- Duplicate code detection

### API Endpoints (All Working)
- `GET /api/links` - Get all links
- `POST /api/links` - Create new shortened link
- `GET /api/links/:code` - Get specific link
- `DELETE /api/links/:code` - Delete link
- `GET /:code` - Redirect and increment clicks
- `GET /healthz` - Health check with uptime

## Storage Setup

### Current: In-Memory Storage (MemStorage)
- Data persists during session
- No database setup required
- Perfect for development and remixes

### Future: Neon Database (Optional)
To switch to Neon database:
1. Create free database at https://neon.tech
2. Add DATABASE_URL to Tools → Secrets
3. Uncomment `DatabaseStorage` in `server/storage.ts`
4. Run `npm run db:push`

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
- `GET /:code` - Redirect endpoint for short links

**Storage Layer**: Repository pattern implementation (IStorage interface) with MemStorage class for in-memory storage and DatabaseStorage class for Neon database. Supports generating random 6-8 character alphanumeric codes with uniqueness validation and automatic URL protocol normalization.

### Data Storage

**Current**: In-memory storage (MemStorage) for development

**Database (Optional)**: PostgreSQL via Neon's serverless driver (@neondatabase/serverless) with WebSocket support.

**ORM**: Drizzle ORM for type-safe database queries and schema management (when using Neon).

**Database Schema** (when using Neon):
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

**Environment Variables**: Optional DATABASE_URL for Neon database connection.

**Type Safety**: Shared schema types between frontend and backend via @shared/schema, ensuring consistency across API boundaries.

## External Dependencies

### Core Framework Dependencies
- **React 18+**: Frontend UI framework
- **Express.js**: Backend web server
- **Vite**: Frontend build tool and dev server
- **TypeScript**: Type safety across the stack

### Database & ORM (Optional - for Neon)
- **@neondatabase/serverless**: PostgreSQL driver for Neon serverless database
- **drizzle-orm**: TypeScript ORM for database operations
- **drizzle-kit**: Schema migration and management tool
- **ws**: WebSocket library required for Neon connection

### UI Component Libraries
- **@radix-ui/***: Comprehensive set of headless UI primitives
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

### Development Tools
- **@replit/vite-plugin-runtime-error-modal**: Dev error overlay
- **@replit/vite-plugin-cartographer**: Replit integration
- **@replit/vite-plugin-dev-banner**: Development banner
- **esbuild**: Backend bundler for production

### Fonts
- **Google Fonts**: Inter (UI) and JetBrains Mono (monospace for codes/URLs)

## Deployment Instructions

### Publishing on Replit
1. Click the "Publish" button in your Replit project
2. Your app will be live at a `.replit.dev` domain
3. Share the URL with anyone to use your link shortener

### Deploying to GitHub
1. Create a repository on GitHub
2. Run: `git remote add github https://github.com/YOUR_USERNAME/YOUR_REPO.git`
3. Push your code: `git push github main`

### Remix Support
When anyone remixes your project:
- Fresh in-memory storage is created
- All API endpoints work immediately
- No additional setup required
- When ready to add database, they follow the Neon setup instructions

## Testing

All endpoints have been tested and verified working:
- ✅ Create links with auto-generated codes
- ✅ Create links with custom codes
- ✅ Detect duplicate codes
- ✅ Auto-increment clicks on redirect
- ✅ Delete links
- ✅ URL protocol normalization
- ✅ Proper error handling and validation
