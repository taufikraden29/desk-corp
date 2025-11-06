// src/types/comment.types.ts
export interface Comment {
  commentId: string;
  taskId: string;
  userId: string;
  content: string;
  attachments?: string[];
  createdAt: string;
}