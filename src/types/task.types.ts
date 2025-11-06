// src/types/task.types.ts
export type Priority = 'low' | 'medium' | 'high' | 'urgent';
export type Status = 'todo' | 'in_progress' | 'review' | 'done';

export interface Task {
  id: string;
  projectId: string;
  workspaceId: string;
  title: string;
  description?: string;
  status: Status;
  priority: Priority;
  dueDate?: string;
  assigneeId?: string; // Refers to Supabase user ID
  creatorId: string;   // Refers to Supabase user ID
  labels: string[];
  attachments: any[]; // Array of attachment objects
  timeEstimate?: number;
  timeSpent?: number;
  position?: number;
  taskNumber?: string;
  completedAt?: string;
  createdAt: string;
  updatedAt: string;
}