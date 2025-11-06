import { BaseService } from './baseService';
import { TimeEntry } from '@/types/database';
import { supabase } from '@/lib/database/client';

export class TimeEntryService extends BaseService<TimeEntry> {
  constructor() {
    super('time_entries');
  }

  async createTimeEntry(timeEntryData: Omit<TimeEntry, 'id' | 'created_at'>): Promise<TimeEntry | null> {
    return this.create(timeEntryData);
  }

  async findTimeEntryById(id: string): Promise<TimeEntry | null> {
    return this.findById(id);
  }

  async getAllTimeEntries(options?: any) {
    return this.findAll(options);
  }

  async updateTimeEntry(id: string, timeEntryData: Partial<TimeEntry>): Promise<TimeEntry | null> {
    return this.update(id, timeEntryData);
  }

  async deleteTimeEntry(id: string): Promise<boolean> {
    return this.delete(id);
  }

  // Custom methods
  async getTimeEntriesByUser(userId: string) {
    const { data, count, error } = await supabase
      .from('time_entries')
      .select('*', { count: 'exact' })
      .eq('user_id', userId)
      .order('start_time', { ascending: false });

    if (error) {
      console.error('Error getting time entries by user:', error);
      throw error;
    }

    return { data: data as TimeEntry[], count };
  }

  async getTimeEntriesByTask(taskId: string) {
    const { data, count, error } = await supabase
      .from('time_entries')
      .select('*', { count: 'exact' })
      .eq('task_id', taskId)
      .order('start_time', { ascending: false });

    if (error) {
      console.error('Error getting time entries by task:', error);
      throw error;
    }

    return { data: data as TimeEntry[], count };
  }

  async getTimeEntriesByProject(projectId: string) {
    const { data, count, error } = await supabase
      .from('time_entries')
      .select('*', { count: 'exact' })
      .eq('project_id', projectId)
      .order('start_time', { ascending: false });

    if (error) {
      console.error('Error getting time entries by project:', error);
      throw error;
    }

    return { data: data as TimeEntry[], count };
  }

  async getTimeEntriesByDateRange(startDate: string, endDate: string) {
    const { data, count, error } = await supabase
      .from('time_entries')
      .select('*', { count: 'exact' })
      .gte('start_time', startDate)
      .lte('start_time', endDate)
      .order('start_time', { ascending: false });

    if (error) {
      console.error('Error getting time entries by date range:', error);
      throw error;
    }

    return { data: data as TimeEntry[], count };
  }

  async getTimeEntriesWithTaskDetails(userId: string) {
    const { data, error } = await supabase
      .from('time_entries')
      .select(`
        *,
        task:tasks!time_entries_task_id_fkey (
          id,
          title,
          project_id
        ),
        project:projects!time_entries_project_id_fkey (
          id,
          name
        )
      `)
      .eq('user_id', userId)
      .order('start_time', { ascending: false });

    if (error) {
      console.error('Error getting time entries with task details:', error);
      throw error;
    }

    return data;
  }

  async calculateTotalTimeForTask(taskId: string): Promise<number> {
    const { data, error } = await supabase
      .from('time_entries')
      .select('duration_minutes')
      .eq('task_id', taskId);

    if (error) {
      console.error('Error calculating total time for task:', error);
      throw error;
    }

    const total = data.reduce((sum, entry) => sum + (entry.duration_minutes || 0), 0);
    return total;
  }

  async calculateTotalTimeForProject(projectId: string): Promise<number> {
    const { data, error } = await supabase
      .from('time_entries')
      .select('duration_minutes')
      .eq('project_id', projectId);

    if (error) {
      console.error('Error calculating total time for project:', error);
      throw error;
    }

    const total = data.reduce((sum, entry) => sum + (entry.duration_minutes || 0), 0);
    return total;
  }

  async calculateTotalBillableTimeForUser(userId: string, billable: boolean = true): Promise<number> {
    const { data, error } = await supabase
      .from('time_entries')
      .select('duration_minutes')
      .eq('user_id', userId)
      .eq('billable', billable);

    if (error) {
      console.error('Error calculating total billable time for user:', error);
      throw error;
    }

    const total = data.reduce((sum, entry) => sum + (entry.duration_minutes || 0), 0);
    return total;
  }
}