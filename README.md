# Task Management App

A Next.js 14 application with Supabase backend for task management.

## Features

- User authentication using Supabase Auth
- Task management with create, read, update, delete operations
- Kanban board for visual task organization
- Project and workspace organization
- Team collaboration features

## Tech Stack

- Next.js 14 with App Router
- TypeScript
- Supabase (PostgreSQL database + Auth)
- Tailwind CSS
- Zustand (state management)
- React Hook Form + Zod (validation)
- Shadcn/ui components

## Authentication

This application uses Supabase Auth for user management:

- User registration and login with email/password
- Session management handled by Supabase
- OAuth integration capability
- Password reset functionality
- Email confirmation flows

**Important**: The application leverages Supabase Auth for user management and connects to the PostgreSQL database for storing tasks, projects, and workspaces.

## Database Schema

The application uses a PostgreSQL database with the following tables (defined in database.md):

- Workspaces: `workspaces` table
- Projects: `projects` table  
- Tasks: `tasks` table
- Comments: `comments` table
- Activities: `activities` table
- Workspace Members: `workspace_members` table
- Project Members: `project_members` table

## Setup

1. Create an account at [Supabase](https://supabase.com)
2. Create a new project
3. Set up the database schema using the SQL in `database.md`
4. Configure Row Level Security (RLS) policies as needed
5. Set environment variables:
   ```bash
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```

6. Install dependencies: `npm install`
7. Run the development server: `npm run dev`

## Environment Variables

- `NEXT_PUBLIC_SUPABASE_URL`: Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Your Supabase anon key (for client-side operations)

## Project Structure

```
src/
├── app/                 # Next.js 14 App Router pages
├── components/         # Reusable React components
├── contexts/           # React context providers
├── lib/               # Utility functions and Supabase config
├── stores/            # Zustand stores
├── types/             # TypeScript type definitions
└── middleware.ts      # Route protection
```

## Security Notes

- All user authentication is managed by Supabase Auth
- Row Level Security (RLS) should be configured in Supabase for data protection
- Always verify user permissions on sensitive operations
- Use service roles carefully for server-side operations