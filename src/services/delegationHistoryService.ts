import { BaseService } from './baseService';
import { DelegationHistory } from '@/types/database';
import { supabase } from '@/lib/database/client';

export class DelegationHistoryService extends BaseService<DelegationHistory> {
  constructor() {
    super('delegation_history');
  }

  async createDelegationHistory(historyData: Omit<DelegationHistory, 'id' | 'created_at'>): Promise<DelegationHistory | null> {
    return this.create(historyData);
  }

  async findDelegationHistoryById(id: string): Promise<DelegationHistory | null> {
    return this.findById(id);
  }

  async getAllDelegationHistory(options?: any) {
    return this.findAll(options);
  }

  async updateDelegationHistory(id: string, historyData: Partial<DelegationHistory>): Promise<DelegationHistory | null> {
    return this.update(id, historyData);
  }

  async deleteDelegationHistory(id: string): Promise<boolean> {
    return this.delete(id);
  }

  // Custom methods
  async getDelegationHistoryByTask(taskId: string) {
    const { data, count, error } = await supabase
      .from('delegation_history')
      .select('*', { count: 'exact' })
      .eq('task_id', taskId)
      .order('delegated_at', { ascending: false });

    if (error) {
      console.error('Error getting delegation history by task:', error);
      throw error;
    }

    return { data: data as DelegationHistory[], count };
  }

  async getDelegationHistoryByUser(userId: string) {
    const { data, count, error } = await supabase
      .from('delegation_history')
      .select('*', { count: 'exact' })
      .or(`from_user_id.eq.${userId},to_user_id.eq.${userId}`)
      .order('delegated_at', { ascending: false });

    if (error) {
      console.error('Error getting delegation history by user:', error);
      throw error;
    }

    return { data: data as DelegationHistory[], count };
  }

  async getDelegationHistoryByDelegatedBy(userId: string) {
    const { data, count, error } = await supabase
      .from('delegation_history')
      .select('*', { count: 'exact' })
      .eq('delegated_by', userId)
      .order('delegated_at', { ascending: false });

    if (error) {
      console.error('Error getting delegation history by delegated by:', error);
      throw error;
    }

    return { data: data as DelegationHistory[], count };
  }

  async getDelegationHistoryWithTaskDetails(taskId: string) {
    const { data, error } = await supabase
      .from('delegation_history')
      .select(`
        *,
        task:tasks!delegation_history_task_id_fkey (
          id,
          title,
          project_id
        ),
        from_user:auth_users!delegation_history_from_user_id_fkey (
          id,
          email,
          user_metadata
        ),
        to_user:auth_users!delegation_history_to_user_id_fkey (
          id,
          email,
          user_metadata
        ),
        delegated_by_user:auth_users!delegation_history_delegated_by_fkey (
          id,
          email,
          user_metadata
        )
      `)
      .eq('task_id', taskId)
      .order('delegated_at', { ascending: false });

    if (error) {
      console.error('Error getting delegation history with task details:', error);
      throw error;
    }

    return data;
  }

  async getDelegationStatsForUser(userId: string) {
    const { data, error } = await supabase
      .from('delegation_history')
      .select(`
        count(*) as total_delegations,
        count(case when from_user_id = '${userId}' then 1 end) as delegated_from_count,
        count(case when to_user_id = '${userId}' then 1 end) as delegated_to_count
      `)
      .or(`from_user_id.eq.${userId},to_user_id.eq.${userId}`);

    if (error) {
      console.error('Error getting delegation stats for user:', error);
      throw error;
    }

    return data[0];
  }
}