// src/types/workspace.types.ts
export interface Workspace {
  id: string;
  name: string;
  description?: string;
  ownerId: string; // Refers to Supabase user ID
  settings?: any; // JSON settings
  createdAt: string;
  updatedAt: string;
}