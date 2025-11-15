# Paste, Link, & Send - Pastebin Clone

This document outlines the requirements and implementation plan for building "Paste, Link, & Send", a modern pastebin clone using the existing tech stack.

## Project Overview

**Name**: Paste, Link, & Send  
**Description**: A modern pastebin clone that allows users to paste text, generate shareable links, and manage their paste history.

## Tech Stack (Already Configured)

- **Framework**: Next.js 15 with React 19
- **Database**: NeonDB (Serverless Postgres) with Drizzle ORM
- **Authentication**: Better Auth with GitHub and Google OAuth
- **API**: tRPC for end-to-end type safety
- **UI**: shadcn/ui components with Tailwind CSS
- **State Management**: TanStack Query

## Must-Have Features

### 1. Marketing Landing Page + Login Page ✅
- **Status**: Partially implemented
- **Location**: `src/app/page.tsx` (landing), `src/app/login/page.tsx` (login)
- **Components**: `src/app/_ui/landing-page-contents.tsx`, `src/components/auth/login-buttons.tsx`
- **Requirements**: 
  - Compelling landing page showcasing the service
  - Clean login page with GitHub/Google OAuth

### 2. Text Input Page (Authenticated Home)
- **Status**: Needs implementation
- **Location**: `src/app/home/page.tsx` (exists but needs paste functionality)
- **Requirements**:
  - Large textarea for paste input
  - Options for paste settings (expiration, syntax highlighting, etc.)
  - Create paste button
  - Real-time character/line count

### 3. Paste Creation + URL Generation
- **URL Format**: `[domain.com]/[userId]/[pasteId]`
- **Requirements**:
  - Generate unique paste IDs
  - Store paste content in database
  - Return shareable URL
  - Support for different paste types (plain text, code, etc.)

### 4. Paste View Page
- **Route**: `/[userId]/[pasteId]`
- **Requirements**:
  - Display paste content with proper formatting
  - Show metadata (creation date, expiration, etc.)
  - Syntax highlighting for code
  - Copy to clipboard functionality
  - Raw text view option

### 5. Database Schema
- **Tables Needed**:
  - `pastes` - Store paste content and metadata
  - Users table (already exists via Better Auth)
- **Paste Schema**:
  ```sql
  - id (UUID, primary key)
  - userId (foreign key to users)
  - title (optional)
  - content (text)
  - language (for syntax highlighting)
  - expiresAt (timestamp, nullable)
  - isPublic (boolean)
  - createdAt (timestamp)
  - updatedAt (timestamp)
  ```

### 6. User Accounts + History
- **Status**: Authentication partially implemented
- **Requirements**:
  - User dashboard showing paste history
  - Ability to edit/delete own pastes
  - Pagination for large histories
  - Search within user's pastes

## Implementation Plan

### Phase 1: Database Setup
1. Create paste schema in `src/db/schema.ts`
2. Generate and run database migration
3. Create tRPC routes for paste operations

### Phase 2: Core Paste Functionality
1. Build paste creation form on home page
2. Implement paste creation API endpoint
3. Create paste view page with dynamic routing
4. Add URL generation logic

### Phase 3: User Experience
1. Enhance landing page with better copy
2. Create user dashboard/history page
3. Add paste management features
4. Implement search functionality

### Phase 4: Advanced Features
1. Syntax highlighting
2. Paste expiration handling
3. Public/private paste settings
4. Copy to clipboard functionality
5. Raw text view

## File Structure

```
src/
├── app/
│   ├── page.tsx                    # Landing page
│   ├── login/page.tsx             # Login page ✅
│   ├── home/page.tsx              # Authenticated home (paste creation)
│   ├── dashboard/page.tsx         # User paste history (new)
│   └── [userId]/[pasteId]/page.tsx # Paste view page (new)
├── components/
│   ├── paste/
│   │   ├── paste-form.tsx         # Paste creation form (new)
│   │   ├── paste-viewer.tsx       # Paste display component (new)
│   │   └── paste-list.tsx         # User paste history (new)
├── db/
│   └── schema.ts                  # Add paste schema
└── trpc/server/routers/
    └── paste.ts                   # Paste-related API routes (new)
```

## Development Commands

```bash
# Development
npm run dev

# Database operations
npm run db:generate    # Generate migration
npm run db:migrate     # Run migration
npm run db:studio      # Open Drizzle studio

# Build and deploy
npm run build
npm run start
```

## Environment Variables Required

```env
DATABASE_URL=your_neon_db_connection_string
GITHUB_CLIENT_ID=your_github_oauth_client_id
GITHUB_CLIENT_SECRET=your_github_oauth_client_secret
GOOGLE_CLIENT_ID=your_google_oauth_client_id
GOOGLE_CLIENT_SECRET=your_google_oauth_client_secret
NEXTAUTH_SECRET=your_nextauth_secret
NEXT_PUBLIC_APP_URL=your_app_url
```

## Success Criteria

- [ ] Users can create an account and log in
- [ ] Authenticated users can create pastes
- [ ] Pastes generate shareable URLs in format `domain.com/userId/pasteId`
- [ ] Public pastes are viewable by anyone with the link
- [ ] Users can view their paste history
- [ ] Basic paste management (delete, edit metadata)
- [ ] Responsive design works on mobile and desktop