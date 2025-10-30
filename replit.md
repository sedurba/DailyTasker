# Daily Activities Task Manager

## Overview

A Portuguese-language daily task management application built with React, Express, and TypeScript. The application allows users to create, edit, complete, and delete tasks with priority levels (high, medium, low). It features a clean, Material Design-inspired interface with filtering capabilities and real-time task statistics.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build Tool**
- React 18 with TypeScript for type safety and component-based UI development
- Vite as the build tool and development server for fast HMR (Hot Module Replacement)
- Wouter for client-side routing (lightweight alternative to React Router)

**State Management**
- TanStack Query (React Query) v5 for server state management, caching, and data synchronization
- Local component state with React hooks for UI state
- Query invalidation strategy ensures data consistency after mutations

**UI Component Library**
- Shadcn/ui components with Radix UI primitives for accessible, customizable components
- "New York" style variant with neutral base color scheme
- Tailwind CSS for utility-first styling with custom design tokens

**Form Management**
- React Hook Form for performant form handling with minimal re-renders
- Zod for runtime schema validation and TypeScript type inference
- @hookform/resolvers integration for seamless validation

**Design System**
- Inter font family via Google Fonts CDN for consistent typography
- Custom CSS variables for theming (light/dark mode support)
- Material Design principles adapted for productivity-focused UX
- Responsive design with mobile-first approach (breakpoint: 768px)

### Backend Architecture

**Server Framework**
- Express.js with TypeScript for RESTful API
- ESM (ES Modules) throughout the codebase
- Custom middleware for request logging and JSON parsing with raw body capture

**API Design**
- RESTful endpoints for CRUD operations on tasks:
  - GET /api/tasks - Retrieve all tasks
  - GET /api/tasks/:id - Retrieve single task
  - POST /api/tasks - Create new task
  - PUT /api/tasks/:id - Update existing task
  - DELETE /api/tasks/:id - Delete task
- Zod schema validation on all incoming data
- Consistent error responses with appropriate HTTP status codes

**Data Layer**
- Interface-based storage abstraction (IStorage) for flexibility
- Current implementation: In-memory storage (MemStorage) using Map data structure
- Schema-driven approach with shared types between client and server
- Prepared for database integration via storage interface pattern

### Data Storage Solutions

**Schema Definition**
- Drizzle ORM with PostgreSQL dialect configured
- Schema defined in shared/schema.ts for type safety across stack
- Task entity with fields: id (UUID), title (text), completed (boolean), priority (text)
- Zod schemas auto-generated from Drizzle schema for validation

**Database Configuration**
- PostgreSQL as target database (via Neon serverless driver)
- Connection pooling ready via @neondatabase/serverless
- Migration system configured with drizzle-kit
- Environment-based configuration (DATABASE_URL)

**Current State vs. Production**
- Development: MemStorage for rapid iteration without database dependency
- Production-ready: Storage interface allows swapping to PostgreSQL implementation without client changes
- Session management prepared with connect-pg-simple for PostgreSQL-backed sessions

### Authentication & Authorization

**Current Implementation**
- No authentication system implemented (single-user application)
- Express session configuration prepared but not active
- Cookie-based session infrastructure in dependencies (connect-pg-simple)

**Future Considerations**
- Session middleware configured for easy activation
- User context can be added to storage methods
- Multi-tenancy support possible via user_id foreign key in tasks table

### External Dependencies

**Third-Party UI Libraries**
- Radix UI primitives (20+ components) for accessible, unstyled components
- Lucide React for icon library (tree-shakeable SVG icons)
- embla-carousel-react for carousel functionality
- cmdk for command palette/search interface
- date-fns for date manipulation and formatting

**Development Tools**
- Replit-specific plugins:
  - @replit/vite-plugin-runtime-error-modal for error overlay
  - @replit/vite-plugin-cartographer for code navigation
  - @replit/vite-plugin-dev-banner for development mode indicator
- PostCSS with Tailwind CSS and Autoprefixer
- esbuild for server-side bundling in production

**Validation & Type Safety**
- Zod for runtime validation throughout the application
- drizzle-zod for automatic Zod schema generation from database schema
- TypeScript strict mode enabled with ESNext module resolution

**HTTP Client**
- Native Fetch API with custom apiRequest wrapper
- Credential inclusion for future session support
- Centralized error handling with status code checking