-- Setup RLS (Row Level Security) Policies for the task management database
-- This should be run after creating all tables

-- Enable RLS on all tables
ALTER TABLE companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE divisions ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE company_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE employee_performance ENABLE ROW LEVEL SECURITY;
ALTER TABLE time_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE task_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_responsibilities ENABLE ROW LEVEL SECURITY;
ALTER TABLE delegation_history ENABLE ROW LEVEL SECURITY;

-- Create policies for accounts table
-- Superadmin can access all accounts
CREATE POLICY "Superadmin full access to accounts" ON accounts
FOR ALL TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM accounts a2
    WHERE a2.user_id = auth.uid() AND a2.job_title = 'Super Administrator'
  )
  OR 
  EXISTS (
    SELECT 1 FROM accounts a3
    WHERE a3.user_id = auth.uid() AND a3.department = 'Administration' AND a3.employee_id LIKE 'SA%'
  )
);

-- Users can view and update their own account
CREATE POLICY "Users can view own account" ON accounts
FOR SELECT TO authenticated
USING (user_id = auth.uid());

CREATE POLICY "Users can update own account" ON accounts
FOR UPDATE TO authenticated
USING (user_id = auth.uid())
WITH CHECK (user_id = auth.uid());

-- Create policies for companies table
-- Superadmin and owners can access all companies
CREATE POLICY "Companies access for authorized" ON companies
FOR ALL TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM accounts a
    WHERE a.user_id = auth.uid() 
    AND (a.job_title = 'Super Administrator' OR a.employee_id LIKE 'SA%')
  )
  OR 
  EXISTS (
    SELECT 1 FROM company_users cu
    WHERE cu.user_id = auth.uid() AND cu.role IN ('superadmin', 'owner', 'manager')
  )
);

-- Create policies for divisions table
CREATE POLICY "Divisions access for authorized" ON divisions
FOR ALL TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM accounts a
    WHERE a.user_id = auth.uid() 
    AND (a.job_title = 'Super Administrator' OR a.employee_id LIKE 'SA%')
  )
  OR 
  EXISTS (
    SELECT 1 FROM company_users cu
    WHERE cu.user_id = auth.uid() AND cu.role IN ('superadmin', 'owner', 'manager')
  )
);

-- Create policies for projects table
CREATE POLICY "Projects access for authorized" ON projects
FOR ALL TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM accounts a
    WHERE a.user_id = auth.uid() 
    AND (a.job_title = 'Super Administrator' OR a.employee_id LIKE 'SA%')
  )
  OR 
  EXISTS (
    SELECT 1 FROM project_members pm
    WHERE pm.user_id = auth.uid()
  )
  OR 
  EXISTS (
    SELECT 1 FROM project_responsibilities pr
    WHERE pr.user_id = auth.uid()
  )
);

-- Create policies for tasks table
CREATE POLICY "Tasks access for authorized" ON tasks
FOR ALL TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM accounts a
    WHERE a.user_id = auth.uid() 
    AND (a.job_title = 'Super Administrator' OR a.employee_id LIKE 'SA%')
  )
  OR 
  assignee_id = auth.uid()
  OR 
  creator_id = auth.uid()
  OR 
  EXISTS (
    SELECT 1 FROM project_members pm
    WHERE pm.project_id = project_id AND pm.user_id = auth.uid()
  )
);

-- Create policies for time_entries table
CREATE POLICY "Time entries access for authorized" ON time_entries
FOR ALL TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM accounts a
    WHERE a.user_id = auth.uid() 
    AND (a.job_title = 'Super Administrator' OR a.employee_id LIKE 'SA%')
  )
  OR 
  user_id = auth.uid()
);

-- Create policies for task_comments table
CREATE POLICY "Task comments access for authorized" ON task_comments
FOR ALL TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM accounts a
    WHERE a.user_id = auth.uid() 
    AND (a.job_title = 'Super Administrator' OR a.employee_id LIKE 'SA%')
  )
  OR 
  user_id = auth.uid()
  OR 
  EXISTS (
    SELECT 1 FROM tasks t
    WHERE t.id = task_id
    AND (
      t.assignee_id = auth.uid() 
      OR t.creator_id = auth.uid()
      OR EXISTS (
        SELECT 1 FROM project_members pm
        WHERE pm.project_id = t.project_id AND pm.user_id = auth.uid()
      )
    )
  )
);

-- Create policies for company_users table
CREATE POLICY "Company users access for authorized" ON company_users
FOR ALL TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM accounts a
    WHERE a.user_id = auth.uid() 
    AND (a.job_title = 'Super Administrator' OR a.employee_id LIKE 'SA%')
  )
  OR 
  user_id = auth.uid()
  OR 
  EXISTS (
    SELECT 1 FROM company_users cu
    WHERE cu.user_id = auth.uid() AND cu.role IN ('superadmin', 'owner', 'manager')
  )
);

-- Create policies for project_members table
CREATE POLICY "Project members access for authorized" ON project_members
FOR ALL TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM accounts a
    WHERE a.user_id = auth.uid() 
    AND (a.job_title = 'Super Administrator' OR a.employee_id LIKE 'SA%')
  )
  OR 
  user_id = auth.uid()
  OR 
  EXISTS (
    SELECT 1 FROM project_members pm
    WHERE pm.user_id = auth.uid()
  )
);

-- Create policies for employee_performance table
CREATE POLICY "Employee performance access for authorized" ON employee_performance
FOR ALL TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM accounts a
    WHERE a.user_id = auth.uid() 
    AND (a.job_title = 'Super Administrator' OR a.employee_id LIKE 'SA%')
  )
  OR 
  user_id = auth.uid()
  OR 
  reviewer_id = auth.uid()
);

-- Create policies for project_responsibilities table
CREATE POLICY "Project responsibilities access for authorized" ON project_responsibilities
FOR ALL TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM accounts a
    WHERE a.user_id = auth.uid() 
    AND (a.job_title = 'Super Administrator' OR a.employee_id LIKE 'SA%')
  )
  OR 
  user_id = auth.uid()
  OR 
  assigned_by = auth.uid()
  OR 
  EXISTS (
    SELECT 1 FROM project_members pm
    WHERE pm.project_id = project_id AND pm.user_id = auth.uid()
  )
);

-- Create policies for delegation_history table
CREATE POLICY "Delegation history access for authorized" ON delegation_history
FOR ALL TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM accounts a
    WHERE a.user_id = auth.uid() 
    AND (a.job_title = 'Super Administrator' OR a.employee_id LIKE 'SA%')
  )
  OR 
  from_user_id = auth.uid()
  OR 
  to_user_id = auth.uid()
  OR 
  delegated_by = auth.uid()
);

-- Grant permissions to service role for administrative tasks
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO service_role;
GRANT USAGE ON SCHEMA public TO service_role;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO service_role;