// src/types/project.types.ts
export interface Project {
  id: string;
  workspaceId: string;
  name: string;
  description?: string;
  color?: string;
  icon?: string;
  ownerId: string; // Refers to Supabase user ID
  settings?: any; // JSON settings
  status: 'active' | 'archived';
  createdAt: string;
  updatedAt: string;
}