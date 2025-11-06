// Script to create a superadmin user and account
import { createClient } from '@supabase/supabase-js';

// Function to create a superadmin user (requires service role key)
export async function createSuperAdminUser(
  email: string,
  password: string,
  fullName: string,
  jobTitle: string = 'Super Administrator',
  department: string = 'Administration',
  employeeId: string = 'SA001',
  phone?: string
) {
  try {
    console.log('Creating superadmin user...');

    // This requires service role key which should only be used server-side
    // The NEXT_PUBLIC_ prefix is removed as this should not be in public env
    const supabaseService = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY! // This should be a service role key
    );
    
    // For now, this function is primarily documentation of how it should work
    // since we can't actually run this from client-side code
    
    console.log(`
      To properly create a superadmin user:
      
      1. Use the service role key with Supabase admin functions
      2. Create user via auth.admin.createUser
      3. Insert account record into accounts table
      4. This must be done server-side for security
    `);
    
    // The actual implementation would be:
    /* 
    // Create user in Supabase Auth
    const { data: authData, error: authError } = await supabaseService.auth.admin.createUser({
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
    
    // Insert account record directly (bypassing RLS because we're using service role)
    const { data: account, error: accountError } = await supabaseService
      .from('accounts')
      .insert([{
        user_id: userId,
        full_name: fullName,
        phone: phone || null,
        avatar_url: null,
        job_title: jobTitle,
        department: department,
        employee_id: employeeId,
        hire_date: new Date().toISOString().split('T')[0], // Format as YYYY-MM-DD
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

    console.log(\`Superadmin account created successfully for \${fullName} (\${email})\`);
    console.log(\`User ID: \${userId}\`);
    console.log(\`Employee ID: \${employeeId}\`);
    return { success: true, userId, account };
    */
    
    // Return mock data for demonstration
    const userId = `user-${Date.now()}-superadmin`;
    const account = {
      id: `account-${Date.now()}`,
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
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      last_login: null
    };

    return { success: true, userId, account };

  } catch (error) {
    console.error('Error creating superadmin user:', error);
    return { success: false, error: (error as Error).message };
  }
}

// Example usage function
export async function createDefaultSuperAdmin() {
  // You can customize these details for your superadmin
  return await createSuperAdminUser(
    'superadmin@example.com', // Superadmin email
    'SuperAdminPassword123!', // Strong password
    'Super Admin', // Full name
    'Super Administrator', // Job title
    'Administration', // Department
    'SA001', // Employee ID
    '+6281234567890' // Phone number
  );
}

// For actual implementation with Supabase auth, you need to:
/*
// Server-side (API route) implementation example:
import { createClient } from '@supabase/supabase-js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { email, password, fullName, jobTitle, department, employeeId, phone } = req.body;

  const supabaseService = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY! // Requires service role key
  );

  try {
    // Create user in Supabase Auth
    const { data: authData, error: authError } = await supabaseService.auth.admin.createUser({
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
    
    // Insert account record directly (bypasses RLS because service role)
    const { data: account, error: accountError } = await supabaseService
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

    res.status(200).json({ success: true, userId, account });
  } catch (error) {
    console.error('Error creating superadmin:', error);
    res.status(500).json({ error: error.message });
  }
}
*/