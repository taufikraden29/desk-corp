import { BaseService } from './baseService';
import { Division } from '@/types/database';
import { supabase } from '@/lib/database/client';

export class DivisionService extends BaseService<Division> {
  constructor() {
    super('divisions');
  }

  async createDivision(divisionData: Omit<Division, 'id' | 'created_at' | 'updated_at'>): Promise<Division | null> {
    return this.create(divisionData);
  }

  async findDivisionById(id: string): Promise<Division | null> {
    return this.findById(id);
  }

  async getAllDivisions(options?: any) {
    return this.findAll(options);
  }

  async updateDivision(id: string, divisionData: Partial<Division>): Promise<Division | null> {
    return this.update(id, divisionData);
  }

  async deleteDivision(id: string): Promise<boolean> {
    return this.delete(id);
  }

  // Custom methods
  async getDivisionsByCompany(companyId: string) {
    const { data, count, error } = await supabase
      .from('divisions')
      .select('*', { count: 'exact' })
      .eq('company_id', companyId)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error getting divisions by company:', error);
      throw error;
    }

    return { data: data as Division[], count };
  }

  async getDivisionWithManager(id: string) {
    const { data, error } = await supabase
      .from('divisions')
      .select(`
        *,
        manager:auth_users!divisions_manager_id_fkey (
          id,
          email,
          user_metadata
        )
      `)
      .eq('id', id)
      .single();

    if (error) {
      console.error('Error getting division with manager:', error);
      throw error;
    }

    return data;
  }
}