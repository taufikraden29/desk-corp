import { BaseService } from './baseService';
import { TaskComment } from '@/types/database';
import { supabase } from '@/lib/database/client';

export class TaskCommentService extends BaseService<TaskComment> {
  constructor() {
    super('task_comments');
  }

  async createComment(commentData: Omit<TaskComment, 'id' | 'created_at'>): Promise<TaskComment | null> {
    return this.create(commentData);
  }

  async findCommentById(id: string): Promise<TaskComment | null> {
    return this.findById(id);
  }

  async getAllComments(options?: any) {
    return this.findAll(options);
  }

  async updateComment(id: string, commentData: Partial<TaskComment>): Promise<TaskComment | null> {
    return this.update(id, commentData);
  }

  async deleteComment(id: string): Promise<boolean> {
    return this.delete(id);
  }

  // Custom methods
  async getCommentsByTask(taskId: string) {
    const { data, count, error } = await supabase
      .from('task_comments')
      .select('*', { count: 'exact' })
      .eq('task_id', taskId)
      .order('created_at', { ascending: true });

    if (error) {
      console.error('Error getting comments by task:', error);
      throw error;
    }

    return { data: data as TaskComment[], count };
  }

  async getCommentsByUser(userId: string) {
    const { data, count, error } = await supabase
      .from('task_comments')
      .select('*', { count: 'exact' })
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error getting comments by user:', error);
      throw error;
    }

    return { data: data as TaskComment[], count };
  }

  async getCommentsWithUserDetails(taskId: string) {
    const { data, error } = await supabase
      .from('task_comments')
      .select(`
        *,
        user:auth_users!task_comments_user_id_fkey (
          id,
          email,
          user_metadata
        )
      `)
      .eq('task_id', taskId)
      .order('created_at', { ascending: true });

    if (error) {
      console.error('Error getting comments with user details:', error);
      throw error;
    }

    return data;
  }

  async updateCommentContent(id: string, content: string): Promise<TaskComment | null> {
    const { data, error } = await supabase
      .from('task_comments')
      .update({ content })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Error updating comment content:', error);
      throw error;
    }

    return data as TaskComment;
  }

  async getCommentsCountByTask(taskId: string): Promise<number> {
    const { count, error } = await supabase
      .from('task_comments')
      .select('*', { count: 'exact' })
      .eq('task_id', taskId);

    if (error) {
      console.error('Error getting comments count by task:', error);
      throw error;
    }

    return count || 0;
  }
}