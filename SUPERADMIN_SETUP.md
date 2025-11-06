# Superadmin Setup Guide

This guide explains how to set up the initial superadmin account for your task management application.

## Prerequisites

1. Your Supabase project must be set up with the database schema from `schema.sql`
2. You need access to your Supabase project's service role key
3. Environment variables must be properly configured

## Environment Variables

Make sure these environment variables are set in your `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key  # Only on server side
```

## Creating the Superadmin Account

Since client-side code cannot create users directly in Supabase Auth (for security reasons), you have several options:

### Option 1: Use Supabase Dashboard
1. Go to your Supabase project dashboard
2. Navigate to Authentication > Users
3. Click "New User" 
4. Create a user with email and password
5. Note the user ID that Supabase generates
6. Insert a corresponding record in the `accounts` table:

```sql
INSERT INTO accounts (
  user_id,
  full_name,
  job_title,
  department,
  employee_id,
  is_active
) VALUES (
  'user-id-from-supabase',  -- Replace with actual user ID
  'Super Admin',
  'Super Administrator',
  'Administration',
  'SA001',
  true
);
```

### Option 2: Server-side API Route (Recommended)
Create an API route that uses the service role key to create users:

```typescript
// pages/api/create-superadmin.ts (or app/api/create-superadmin/route.ts for app router)
import { createClient } from '@supabase/supabase-js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { email, password, fullName } = req.body;

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY // Requires service role key
  );

  try {
    // Create user
    const { data: authData, error: authError } = await supabase.auth.admin.createUser({
      email,
      password,
      emailConfirm: true, // Skip email verification for superadmin
      userMetadata: {
        full_name: fullName,
        role: 'superadmin'
      }
    });

    if (authError) throw authError;

    const userId = authData.user.id;

    // Create account profile
    const { error: profileError } = await supabase
      .from('accounts')
      .insert([{
        user_id: userId,
        full_name: fullName,
        job_title: 'Super Administrator',
        department: 'Administration',
        employee_id: 'SA001',
        is_active: true
      }]);

    if (profileError) throw profileError;

    res.status(200).json({ success: true, userId });
  } catch (error) {
    console.error('Error creating superadmin:', error);
    res.status(500).json({ error: error.message });
  }
}
```

### Option 3: Database Seed Script
You can also create a seed script to initialize your database with a default superadmin:

```typescript
// scripts/seed-superadmin.ts
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function seedSuperAdmin() {
  const email = 'superadmin@yourcompany.com';
  const password = process.env.DEFAULT_SUPERADMIN_PASSWORD; // Store securely
  const fullName = 'Super Admin';

  // Create user via Auth
  const { data: authData, error: authError } = await supabase.auth.admin.createUser({
    email,
    password,
    emailConfirm: true,
    userMetadata: {
      full_name: fullName,
      role: 'superadmin'
    }
  });

  if (authError) {
    console.error('Error creating user:', authError);
    return;
  }

  const userId = authData.user.id;

  // Create account profile
  const { error: profileError } = await supabase
    .from('accounts')
    .insert([{
      user_id: userId,
      full_name: fullName,
      job_title: 'Super Administrator',
      department: 'Administration',
      employee_id: 'SA001',
      is_active: true
    }]);

  if (profileError) {
    console.error('Error creating account profile:', profileError);
    return;
  }

  console.log(`Superadmin created successfully! User ID: ${userId}`);
}

seedSuperAdmin();
```

## Important Security Notes

1. Never expose your service role key in client-side code
2. Always use strong passwords for superadmin accounts
3. Limit the number of superadmin accounts
4. Consider implementing 2FA for superadmin accounts
5. Regularly audit access to superadmin accounts

## Testing the Superadmin Account

Once created, you should be able to:
1. Log in with the superadmin credentials
2. Access all dashboard features
3. Create and manage companies, divisions, projects, tasks, and team members
4. Access the profiles management section to manage user accounts