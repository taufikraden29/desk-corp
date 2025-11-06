import { BaseService } from './baseService';
import { EmployeePerformance } from '@/types/database';
import { supabase } from '@/lib/database/client';

export class EmployeePerformanceService extends BaseService<EmployeePerformance> {
  constructor() {
    super('employee_performance');
  }

  async createPerformance(performanceData: Omit<EmployeePerformance, 'id' | 'created_at' | 'updated_at'>): Promise<EmployeePerformance | null> {
    return this.create(performanceData);
  }

  async findPerformanceById(id: string): Promise<EmployeePerformance | null> {
    return this.findById(id);
  }

  async getAllPerformances(options?: any) {
    return this.findAll(options);
  }

  async updatePerformance(id: string, performanceData: Partial<EmployeePerformance>): Promise<EmployeePerformance | null> {
    return this.update(id, performanceData);
  }

  async deletePerformance(id: string): Promise<boolean> {
    return this.delete(id);
  }

  // Custom methods
  async getPerformanceByUser(userId: string) {
    const { data, count, error } = await supabase
      .from('employee_performance')
      .select('*', { count: 'exact' })
      .eq('user_id', userId)
      .order('review_period', { ascending: false });

    if (error) {
      console.error('Error getting performance by user:', error);
      throw error;
    }

    return { data: data as EmployeePerformance[], count };
  }

  async getPerformanceByPeriod(reviewPeriod: string) {
    const { data, count, error } = await supabase
      .from('employee_performance')
      .select('*', { count: 'exact' })
      .eq('review_period', reviewPeriod)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error getting performance by period:', error);
      throw error;
    }

    return { data: data as EmployeePerformance[], count };
  }

  async getPerformanceWithUserDetails(id: string) {
    const { data, error } = await supabase
      .from('employee_performance')
      .select(`
        *,
        user:auth_users!employee_performance_user_id_fkey (
          id,
          email,
          user_metadata
        ),
        reviewer:auth_users!employee_performance_reviewer_id_fkey (
          id,
          email,
          user_metadata
        )
      `)
      .eq('id', id)
      .single();

    if (error) {
      console.error('Error getting performance with user details:', error);
      throw error;
    }

    return data;
  }

  async getLatestPerformanceByUser(userId: string) {
    const { data, error } = await supabase
      .from('employee_performance')
      .select('*')
      .eq('user_id', userId)
      .order('review_period', { ascending: false })
      .limit(1)
      .single();

    if (error) {
      console.error('Error getting latest performance by user:', error);
      throw error;
    }

    return data as EmployeePerformance;
  }

  async updatePerformanceRatings(
    id: string,
    ratings: {
      quality_rating?: string;
      productivity_rating?: string;
      teamwork_rating?: string;
      overall_rating?: string;
    }
  ): Promise<EmployeePerformance | null> {
    const { data, error } = await supabase
      .from('employee_performance')
      .update({ 
        ...ratings,
        updated_at: new Date().toISOString() 
      })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Error updating performance ratings:', error);
      throw error;
    }

    return data as EmployeePerformance;
  }
}