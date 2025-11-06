import { supabase } from './client';

// Utility functions for common database operations

/**
 * Check if a user exists in the database
 */
export async function userExists(userId: string): Promise<boolean> {
  const { data, error } = await supabase
    .from('auth.users')
    .select('id')
    .eq('id', userId)
    .single();

  if (error) {
    console.error('Error checking if user exists:', error);
    return false;
  }

  return !!data;
}

/**
 * Check if a company exists in the database
 */
export async function companyExists(companyId: string): Promise<boolean> {
  const { data, error } = await supabase
    .from('companies')
    .select('id')
    .eq('id', companyId)
    .single();

  if (error) {
    console.error('Error checking if company exists:', error);
    return false;
  }

  return !!data;
}

/**
 * Check if a division exists in the database
 */
export async function divisionExists(divisionId: string): Promise<boolean> {
  const { data, error } = await supabase
    .from('divisions')
    .select('id')
    .eq('id', divisionId)
    .single();

  if (error) {
    console.error('Error checking if division exists:', error);
    return false;
  }

  return !!data;
}

/**
 * Check if a project exists in the database
 */
export async function projectExists(projectId: string): Promise<boolean> {
  const { data, error } = await supabase
    .from('projects')
    .select('id')
    .eq('id', projectId)
    .single();

  if (error) {
    console.error('Error checking if project exists:', error);
    return false;
  }

  return !!data;
}

/**
 * Check if a task exists in the database
 */
export async function taskExists(taskId: string): Promise<boolean> {
  const { data, error } = await supabase
    .from('tasks')
    .select('id')
    .eq('id', taskId)
    .single();

  if (error) {
    console.error('Error checking if task exists:', error);
    return false;
  }

  return !!data;
}

/**
 * Get user's companies with role information
 */
export async function getUserCompanies(userId: string) {
  const { data, error } = await supabase
    .from('company_users')
    .select(`
      id,
      company_id,
      role,
      is_active,
      join_date,
      companies (
        id,
        name,
        description
      )
    `)
    .eq('user_id', userId)
    .eq('is_active', true);

  if (error) {
    console.error('Error getting user companies:', error);
    throw error;
  }

  return data;
}

/**
 * Get user's projects with role information
 */
export async function getUserProjects(userId: string) {
  const { data, error } = await supabase
    .from('project_members')
    .select(`
      id,
      project_id,
      role,
      projects (
        id,
        name,
        description,
        status,
        progress
      )
    `)
    .eq('user_id', userId);

  if (error) {
    console.error('Error getting user projects:', error);
    throw error;
  }

  return data;
}

/**
 * Get project tasks with assignee information
 */
export async function getProjectTasksWithAssignees(projectId: string) {
  const { data, error } = await supabase
    .from('tasks')
    .select(`
      *,
      assignee:auth_users!tasks_assignee_id_fkey (
        id,
        email,
        user_metadata
      ),
      creator:auth_users!tasks_creator_id_fkey (
        id,
        email,
        user_metadata
      )
    `)
    .eq('project_id', projectId)
    .order('position', { ascending: true });

  if (error) {
    console.error('Error getting project tasks with assignees:', error);
    throw error;
  }

  return data;
}

/**
 * Calculate project progress based on task completion
 */
export async function calculateProjectProgress(projectId: string): Promise<number> {
  const { data: tasks, error } = await supabase
    .from('tasks')
    .select('status')
    .eq('project_id', projectId);

  if (error) {
    console.error('Error calculating project progress:', error);
    throw error;
  }

  if (tasks.length === 0) {
    return 0;
  }

  const completedTasks = tasks.filter(task => task.status === 'done').length;
  const progress = Math.round((completedTasks / tasks.length) * 100);

  return progress;
}

/**
 * Update project progress in the database
 */
export async function updateProjectProgressInDB(projectId: string): Promise<number> {
  const progress = await calculateProjectProgress(projectId);
  
  const { error } = await supabase
    .from('projects')
    .update({ progress })
    .eq('id', projectId);

  if (error) {
    console.error('Error updating project progress in DB:', error);
    throw error;
  }

  return progress;
}

/**
 * Get task dependencies
 */
export async function getTaskDependencies(taskId: string) {
  const { data, error } = await supabase
    .from('tasks')
    .select(`
      id,
      title,
      status,
      depends_on
    `)
    .overlaps('depends_on', [taskId]); // This finds tasks that depend ON the given task

  if (error) {
    console.error('Error getting task dependencies:', error);
    throw error;
  }

  return data;
}

/**
 * Get tasks that the given task depends on
 */
export async function getTaskDependsOn(taskId: string) {
  const { data, error } = await supabase
    .from('tasks')
    .select('id, title, status, depends_on')
    .eq('id', taskId);

  if (error) {
    console.error('Error getting task depends_on:', error);
    throw error;
  }

  if (!data || data.length === 0) {
    return [];
  }

  const task = data[0];
  if (!task.depends_on || task.depends_on.length === 0) {
    return [];
  }

  const { data: dependencies, error: depError } = await supabase
    .from('tasks')
    .select('id, title, status')
    .in('id', task.depends_on);

  if (depError) {
    console.error('Error getting task dependencies:', depError);
    throw depError;
  }

  return dependencies;
}

/**
 * Check if an account exists in the database
 */
export async function accountExists(userId: string): Promise<boolean> {
  const { data, error } = await supabase
    .from('accounts')
    .select('id')
    .eq('user_id', userId)
    .single();

  if (error) {
    console.error('Error checking if account exists:', error);
    return false;
  }

  return !!data;
}

/**
 * Get account by user ID
 */
export async function getAccountByUserId(userId: string) {
  const { data, error } = await supabase
    .from('accounts')
    .select('*')
    .eq('user_id', userId)
    .single();

  if (error) {
    console.error('Error getting account by user ID:', error);
    throw error;
  }

  return data;
}