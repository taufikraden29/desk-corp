// TypeScript interfaces for the task management database

// Enum types
export type UserRole = 'superadmin' | 'owner' | 'manager' | 'staff';
export type TaskStatus = 'todo' | 'in_progress' | 'review' | 'done';
export type TaskPriority = 'low' | 'medium' | 'high' | 'urgent';
export type ProjectStatus = 'planning' | 'active' | 'completed' | 'cancelled';
export type PerformanceRating = 'poor' | 'needs_improvement' | 'meets_expectations' | 'exceeds' | 'outstanding';
export type ResponsibilityType = 'pic' | 'coordinator' | 'backup_pic' | 'member';
export type NotificationType = 'assignment' | 'delegation' | 'deadline' | 'mention' | 'system';

// Settings interface for companies
export interface CompanySettings {
  taskPrefix?: string;
  timeTracking?: boolean;
  [key: string]: any;
}

// Company interface
export interface Company {
  id: string;
  name: string;
  description?: string;
  address?: string;
  phone?: string;
  email?: string;
  settings: CompanySettings;
  created_at: string;
  updated_at: string;
}

// Division interface
export interface Division {
  id: string;
  company_id: string;
  name: string;
  description?: string;
  manager_id?: string;
  color?: string;
  budget?: number;
  created_at: string;
  updated_at: string;
}

// Project interface
export interface Project {
  id: string;
  division_id: string;
  name: string;
  description?: string;
  type: string;
  status: ProjectStatus;
  priority: TaskPriority;
  start_date?: string;
  end_date?: string;
  budget?: number;
  actual_cost?: number;
  progress: number;
  owner_id: string;
  pic_id?: string;
  coordinator_id?: string;
  created_at: string;
  updated_at: string;
}

// Task interface
export interface Task {
  id: string;
  project_id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  due_date?: string;
  assignee_id?: string;
  creator_id: string;
  
  // Delegation fields
  delegated_by?: string;
  delegated_at?: string;
  is_delegated: boolean;
  original_assignee_id?: string;
  delegation_notes?: string;
  delegation_chain: any[];
  
  // Task details
  estimated_hours?: number;
  actual_hours: number;
  position: number;
  labels: string[];
  attachments: string[];
  depends_on: string[];
  is_blocked: boolean;
  completed_at?: string;
  created_at: string;
  updated_at: string;
}

// Employee Performance interface
export interface EmployeePerformance {
  id: string;
  user_id: string;
  division_id?: string;
  review_period: string; // Date
  tasks_completed: number;
  tasks_assigned: number;
  on_time_completion_rate: number;
  quality_rating?: PerformanceRating;
  productivity_rating?: PerformanceRating;
  teamwork_rating?: PerformanceRating;
  overall_rating?: PerformanceRating;
  notes?: string;
  reviewer_id?: string;
  created_at: string;
  updated_at: string;
}

// Time Entry interface
export interface TimeEntry {
  id: string;
  user_id: string;
  task_id?: string;
  project_id?: string;
  start_time: string;
  end_time?: string;
  duration_minutes?: number;
  description?: string;
  billable: boolean;
  created_at: string;
}

// Task Comment interface
export interface TaskComment {
  id: string;
  task_id: string;
  user_id: string;
  content: string;
  type: string;
  attachments: string[];
  created_at: string;
}

// Project Responsibility interface
export interface ProjectResponsibility {
  id: string;
  project_id: string;
  user_id: string;
  responsibility_type: ResponsibilityType;
  assigned_by: string;
  assigned_at: string;
  notes?: string;
  is_active: boolean;
  created_at: string;
}

// Delegation History interface
export interface DelegationHistory {
  id: string;
  task_id: string;
  from_user_id: string;
  to_user_id: string;
  delegated_by: string;
  reason?: string;
  notes?: string;
  delegated_at: string;
  status: TaskStatus;
  created_at: string;
}

// Company User interface
export interface CompanyUser {
  id: string;
  company_id: string;
  user_id: string;
  role: UserRole;
  division_id?: string;
  position?: string;
  join_date: string;
  is_active: boolean;
  created_at: string;
}

// Project Member interface
export interface ProjectMember {
  id: string;
  project_id: string;
  user_id: string;
  role: UserRole;
  assigned_date: string;
  created_at: string;
}

// Notification interface
export interface Notification {
  id: string;
  user_id: string;
  title: string;
  message: string;
  type: NotificationType;
  related_entity_type?: string;
  related_entity_id?: string;
  is_read: boolean;
  created_at: string;
}

// Account interface (User Profile)
export interface Account {
  id: string;
  user_id: string;
  full_name: string;
  phone?: string;
  avatar_url?: string;
  job_title?: string;
  department?: string;
  employee_id?: string;
  hire_date?: string; // Date
  date_of_birth?: string; // Date
  address?: string;
  emergency_contact: any;
  preferences: any;
  is_active: boolean;
  last_login?: string;
  created_at: string;
  updated_at: string;
}