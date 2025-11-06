# Database Setup and Initialization

This guide provides instructions for setting up the database schema, RLS policies, and creating the initial superadmin account.

## Step 1: Create Database Schema

First, run the main schema:

```sql
-- Run this in your Supabase SQL editor
-- Content from schema.sql
```

## Step 2: Setup Row Level Security (RLS)

After creating all tables, run the RLS setup:

```sql
-- Run this in your Supabase SQL editor
-- Content from rls-setup.sql
```

## Step 3: Create Initial Superadmin Account (Using Service Role)

Since RLS is enabled, you need to use a service role key to create the first superadmin account. Here are your options:

### Option A: Direct Database Insert (Recommended for initial setup)

Use the Supabase Dashboard SQL Editor with your service role key:

```sql
-- Create the user in auth (this requires service role)
-- This is typically done from an API route using the service role key
-- but for initial setup, you might need to create manually or via auth admin API

-- In the meantime, if you need to bypass RLS for initial setup, run:
BEGIN;
-- Temporarily disable RLS
ALTER TABLE accounts DISABLE ROW LEVEL SECURITY;
ALTER TABLE company_users DISABLE ROW LEVEL SECURITY;

-- Create your superadmin account directly
INSERT INTO accounts (
  user_id,
  full_name,
  job_title,
  department,
  employee_id,
  is_active,
  hire_date
) VALUES (
  'your-superadmin-user-id', -- You'll get this from Supabase Auth
  'Super Admin',
  'Super Administrator',
  'Administration',
  'SA001',
  true,
  CURRENT_DATE
);

-- Re-enable RLS
ALTER TABLE company_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE accounts ENABLE ROW LEVEL SECURITY;
COMMIT;
```

### Option B: API Route Implementation (Recommended for production)

Create an API route that uses the service role key:

```typescript
// pages/api/setup-superadmin.ts (or app/api/setup-superadmin/route.ts for app router)
import { createClient } from '@supabase/supabase-js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY! // This requires the service role key
  );

  const { email, password, fullName, jobTitle, department, employeeId, phone } = req.body;

  try {
    // Create user in Supabase Auth
    const { data: authData, error: authError } = await supabase.auth.admin.createUser({
      email,
      password,
      emailConfirm: true, // Skip email verification for superadmin
      userMetadata: {
        full_name: fullName,
        job_title: jobTitle,
        department: department
      }
    });

    if (authError) throw authError;

    const userId = authData.user.id;
    
    // Insert account record (bypasses RLS due to service role)
    const { data: account, error: accountError } = await supabase
      .from('accounts')
      .insert([{
        user_id: userId,
        full_name: fullName,
        phone: phone || null,
        avatar_url: null,
        job_title: jobTitle,
        department: department,
        employee_id: employeeId,
        hire_date: new Date().toISOString().split('T')[0],
        date_of_birth: null,
        address: null,
        emergency_contact: {},
        preferences: {
          notifications: true,
          language: 'id',
          theme: 'light'
        },
        is_active: true,
      }])
      .select()
      .single();

    if (accountError) throw accountError;

    res.status(200).json({ 
      success: true, 
      userId: userId, 
      accountId: account.id,
      message: 'Superadmin account created successfully' 
    });
  } catch (error) {
    console.error('Error creating superadmin:', error);
    res.status(500).json({ error: error.message });
  }
}
```

## Step 4: Environment Configuration

Make sure your `.env.local` file has these variables:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key  # Only for server-side usage
```

## Step 5: Testing

1. Create your superadmin account using one of the methods above
2. Try logging in with the credentials
3. Verify that you have full access to all dashboard features

## Important Security Notes

- Never expose your `SUPABASE_SERVICE_ROLE_KEY` in client-side code
- Only use service role keys in server-side operations
- Limit access to your superadmin accounts
- Consider implementing additional security measures like 2FA for superadmin accounts