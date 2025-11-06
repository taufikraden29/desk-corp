# Task Management Database Implementation

This directory contains the complete implementation for a comprehensive task management system using PostgreSQL and Supabase.

## Database Schema

The database schema includes the following tables and features:

### Enum Types
- `user_role`: superadmin, owner, manager, staff
- `task_status`: todo, in_progress, review, done
- `task_priority`: low, medium, high, urgent
- `project_status`: planning, active, completed, cancelled
- `performance_rating`: poor, needs_improvement, meets_expectations, exceeds, outstanding
- `responsibility_type`: pic, coordinator, backup_pic, member

### Core Tables
1. **Companies** - Organization information with JSONB settings
2. **Divisions** - Department/section tracking with budget management
3. **Projects** - Project management with status, priority, and progress tracking
4. **Tasks** - Task management with delegation, time tracking, and dependencies
5. **Employee Performance** - Performance tracking and reviews
6. **Time Entries** - Time tracking for tasks and projects
7. **Task Comments** - Comments and updates system
8. **Project Responsibilities** - Project role assignments
9. **Delegation History** - Audit trail for task delegations
10. **Company Users** - User-company relationships with roles
11. **Project Members** - Project membership system

## TypeScript Implementation

### Interfaces
All database tables have corresponding TypeScript interfaces in `src/types/database.ts`:
- Complete type definitions for all tables
- Enum type definitions
- Proper typing for JSONB fields and arrays

### Service Layer
Each table has a dedicated service class with:
- CRUD operations (create, read, update, delete)
- Custom methods for specific business logic
- Relationship handling
- Error handling

## Usage Examples

### Creating a Service Instance
```typescript
import { CompanyService } from '@/services';

const companyService = new CompanyService();
```

### Creating a Company
```typescript
const company = await companyService.createCompany({
  name: 'My Company',
  description: 'A sample company',
  settings: {
    taskPrefix: 'MYCOMP',
    timeTracking: true
  }
});
```

### Getting Tasks for a Project
```typescript
import { TaskService } from '@/services';

const taskService = new TaskService();
const tasks = await taskService.getTasksByProject('project-id');
```

## Environment Variables

Make sure to set these environment variables in your `.env.local` file:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Database Setup

1. Create a Supabase project
2. Execute the SQL schema from `schema.sql` in your Supabase SQL editor
3. Set up the required environment variables
4. You can populate sample data using the `populateSampleData` function

## Sample Data

To populate the database with sample data:

```typescript
import { populateSampleData } from '@/lib/database';

await populateSampleData();
```

## Utilities

The `utils.ts` file contains helpful functions for:
- Checking entity existence (user, company, division, etc.)
- Getting user's companies and projects
- Calculating project progress
- Handling task dependencies
- And more

## Security

The schema includes placeholders for Row Level Security (RLS) policies. These can be enabled based on your application's security requirements.

## Performance

The schema includes proper indexes for:
- Task lookups by project, assignee, and status
- Project lookups by division and status
- Performance tracking by user and period
- Time entries by user and task
- And more

This implementation provides a solid foundation for a comprehensive task management system with support for companies, divisions, projects, tasks, delegation, time tracking, and performance reviews.