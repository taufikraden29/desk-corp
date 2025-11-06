import { BaseService } from './baseService';
import { CompanyUser } from '@/types/database';
import { supabase } from '@/lib/database/client';

export class CompanyUserService extends BaseService<CompanyUser> {
  constructor() {
    super('company_users');
  }

  async createCompanyUser(companyUserData: Omit<CompanyUser, 'id' | 'created_at'>): Promise<CompanyUser | null> {
    return this.create(companyUserData);
  }

  async findCompanyUserById(id: string): Promise<CompanyUser | null> {
    return this.findById(id);
  }

  async getAllCompanyUsers(options?: any) {
    return this.findAll(options);
  }

  async updateCompanyUser(id: string, companyUserData: Partial<CompanyUser>): Promise<CompanyUser | null> {
    return this.update(id, companyUserData);
  }

  async deleteCompanyUser(id: string): Promise<boolean> {
    return this.delete(id);
  }

  // Custom methods
  async getCompanyUsersByCompany(companyId: string) {
    const { data, count, error } = await supabase
      .from('company_users')
      .select('*', { count: 'exact' })
      .eq('company_id', companyId)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error getting company users by company:', error);
      throw error;
    }

    return { data: data as CompanyUser[], count };
  }

  async getCompanyUsersByUser(userId: string) {
    const { data, count, error } = await supabase
      .from('company_users')
      .select('*', { count: 'exact' })
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error getting company users by user:', error);
      throw error;
    }

    return { data: data as CompanyUser[], count };
  }

  async getCompanyUsersByRole(role: string) {
    const { data, count, error } = await supabase
      .from('company_users')
      .select('*', { count: 'exact' })
      .eq('role', role)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error getting company users by role:', error);
      throw error;
    }

    return { data: data as CompanyUser[], count };
  }

  async getActiveCompanyUsersByCompany(companyId: string) {
    const { data, count, error } = await supabase
      .from('company_users')
      .select('*', { count: 'exact' })
      .eq('company_id', companyId)
      .eq('is_active', true)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error getting active company users by company:', error);
      throw error;
    }

    return { data: data as CompanyUser[], count };
  }

  async getCompanyUsersWithDetails(companyId: string) {
    const { data, error } = await supabase
      .from('company_users')
      .select(`
        *,
        user:auth_users!company_users_user_id_fkey (
          id,
          email,
          user_metadata
        ),
        division:divisions!company_users_division_id_fkey (
          id,
          name
        )
      `)
      .eq('company_id', companyId)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error getting company users with details:', error);
      throw error;
    }

    return data;
  }

  async updateCompanyUserRole(companyUserId: string, role: string): Promise<CompanyUser | null> {
    const { data, error } = await supabase
      .from('company_users')
      .update({ role })
      .eq('id', companyUserId)
      .select()
      .single();

    if (error) {
      console.error('Error updating company user role:', error);
      throw error;
    }

    return data as CompanyUser;
  }

  async updateUserActiveStatus(companyUserId: string, isActive: boolean): Promise<CompanyUser | null> {
    const { data, error } = await supabase
      .from('company_users')
      .update({ is_active: isActive })
      .eq('id', companyUserId)
      .select()
      .single();

    if (error) {
      console.error('Error updating user active status:', error);
      throw error;
    }

    return data as CompanyUser;
  }

  async removeUserFromCompany(companyId: string, userId: string): Promise<boolean> {
    const { error } = await supabase
      .from('company_users')
      .delete()
      .eq('company_id', companyId)
      .eq('user_id', userId);

    if (error) {
      console.error('Error removing user from company:', error);
      throw error;
    }

    return true;
  }
}