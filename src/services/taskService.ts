import { BaseService } from './baseService';
import { Task } from '@/types/database';
import { supabase } from '@/lib/database/client';

export class TaskService extends BaseService<Task> {
  constructor() {
    super('tasks');
  }

  async createTask(taskData: Omit<Task, 'id' | 'created_at' | 'updated_at'>): Promise<Task | null> {
    return this.create(taskData);
  }

  async findTaskById(id: string): Promise<Task | null> {
    return this.findById(id);
  }

  async getAllTasks(options?: any) {
    return this.findAll(options);
  }

  async updateTask(id: string, taskData: Partial<Task>): Promise<Task | null> {
    return this.update(id, taskData);
  }

  async deleteTask(id: string): Promise<boolean> {
    return this.delete(id);
  }

  // Custom methods
  async getTasksByProject(projectId: string) {
    const { data, count, error } = await supabase
      .from('tasks')
      .select('*', { count: 'exact' })
      .eq('project_id', projectId)
      .order('position', { ascending: true });

    if (error) {
      console.error('Error getting tasks by project:', error);
      throw error;
    }

    return { data: data as Task[], count };
  }

  async getTasksByAssignee(assigneeId: string) {
    const { data, count, error } = await supabase
      .from('tasks')
      .select('*', { count: 'exact' })
      .eq('assignee_id', assigneeId)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error getting tasks by assignee:', error);
      throw error;
    }

    return { data: data as Task[], count };
  }

  async getTasksByStatus(status: string) {
    const { data, count, error } = await supabase
      .from('tasks')
      .select('*', { count: 'exact' })
      .eq('status', status)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error getting tasks by status:', error);
      throw error;
    }

    return { data: data as Task[], count };
  }

  async getTaskWithDetails(id: string) {
    const { data, error } = await supabase
      .from('tasks')
      .select(`
        *,
        project:projects!tasks_project_id_fkey (
          id,
          name,
          division_id
        ),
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
      .eq('id', id)
      .single();

    if (error) {
      console.error('Error getting task with details:', error);
      throw error;
    }

    return data;
  }

  async updateTaskStatus(id: string, status: string): Promise<Task | null> {
    const { data, error } = await supabase
      .from('tasks')
      .update({ 
        status, 
        updated_at: new Date().toISOString(),
        ...(status === 'done' && { completed_at: new Date().toISOString() })
      })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Error updating task status:', error);
      throw error;
    }

    return data as Task;
  }

  async delegateTask(
    taskId: string, 
    newAssigneeId: string, 
    delegatedById: string, 
    notes?: string
  ): Promise<Task | null> {
    const { data: task, error: taskError } = await supabase
      .from('tasks')
      .select('*')
      .eq('id', taskId)
      .single();

    if (taskError) {
      console.error('Error getting task for delegation:', taskError);
      throw taskError;
    }

    if (!task) {
      throw new Error('Task not found');
    }

    // Update delegation fields
    const delegationChain = [
      ...(task.delegation_chain || []),
      {
        from: task.assignee_id,
        to: newAssigneeId,
        delegated_by: delegatedById,
        delegated_at: new Date().toISOString(),
        notes
      }
    ];

    const { data, error } = await supabase
      .from('tasks')
      .update({
        assignee_id: newAssigneeId,
        original_assignee_id: task.original_assignee_id || task.assignee_id,
        delegated_by: delegatedById,
        delegated_at: new Date().toISOString(),
        is_delegated: true,
        delegation_notes: notes,
        delegation_chain: delegationChain,
        updated_at: new Date().toISOString()
      })
      .eq('id', taskId)
      .select()
      .single();

    if (error) {
      console.error('Error delegating task:', error);
      throw error;
    }

    // Create delegation history record
    const { error: historyError } = await supabase
      .from('delegation_history')
      .insert({
        task_id: taskId,
        from_user_id: task.assignee_id,
        to_user_id: newAssigneeId,
        delegated_by: delegatedById,
        reason: notes,
        status: task.status
      });

    if (historyError) {
      console.error('Error creating delegation history:', historyError);
      // Don't throw here as the task delegation was successful
    }

    return data as Task;
  }
}