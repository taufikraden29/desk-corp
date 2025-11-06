import { BaseService } from './baseService';
import { ProjectResponsibility } from '@/types/database';
import { supabase } from '@/lib/database/client';

export class ProjectResponsibilityService extends BaseService<ProjectResponsibility> {
  constructor() {
    super('project_responsibilities');
  }

  async createResponsibility(responsibilityData: Omit<ProjectResponsibility, 'id' | 'created_at'>): Promise<ProjectResponsibility | null> {
    return this.create(responsibilityData);
  }

  async findResponsibilityById(id: string): Promise<ProjectResponsibility | null> {
    return this.findById(id);
  }

  async getAllResponsibilities(options?: any) {
    return this.findAll(options);
  }

  async updateResponsibility(id: string, responsibilityData: Partial<ProjectResponsibility>): Promise<ProjectResponsibility | null> {
    return this.update(id, responsibilityData);
  }

  async deleteResponsibility(id: string): Promise<boolean> {
    return this.delete(id);
  }

  // Custom methods
  async getResponsibilitiesByProject(projectId: string) {
    const { data, count, error } = await supabase
      .from('project_responsibilities')
      .select('*', { count: 'exact' })
      .eq('project_id', projectId)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error getting responsibilities by project:', error);
      throw error;
    }

    return { data: data as ProjectResponsibility[], count };
  }

  async getResponsibilitiesByUser(userId: string) {
    const { data, count, error } = await supabase
      .from('project_responsibilities')
      .select('*', { count: 'exact' })
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error getting responsibilities by user:', error);
      throw error;
    }

    return { data: data as ProjectResponsibility[], count };
  }

  async getResponsibilitiesByType(responsibilityType: string) {
    const { data, count, error } = await supabase
      .from('project_responsibilities')
      .select('*', { count: 'exact' })
      .eq('responsibility_type', responsibilityType)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error getting responsibilities by type:', error);
      throw error;
    }

    return { data: data as ProjectResponsibility[], count };
  }

  async getActiveResponsibilitiesByProject(projectId: string) {
    const { data, count, error } = await supabase
      .from('project_responsibilities')
      .select('*', { count: 'exact' })
      .eq('project_id', projectId)
      .eq('is_active', true)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error getting active responsibilities by project:', error);
      throw error;
    }

    return { data: data as ProjectResponsibility[], count };
  }

  async getProjectResponsibilitiesWithUserDetails(projectId: string) {
    const { data, error } = await supabase
      .from('project_responsibilities')
      .select(`
        *,
        user:auth_users!project_responsibilities_user_id_fkey (
          id,
          email,
          user_metadata
        ),
        assigned_by_user:auth_users!project_responsibilities_assigned_by_fkey (
          id,
          email,
          user_metadata
        )
      `)
      .eq('project_id', projectId)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error getting project responsibilities with user details:', error);
      throw error;
    }

    return data;
  }

  async updateResponsibilityStatus(id: string, isActive: boolean): Promise<ProjectResponsibility | null> {
    const { data, error } = await supabase
      .from('project_responsibilities')
      .update({ is_active: isActive })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Error updating responsibility status:', error);
      throw error;
    }

    return data as ProjectResponsibility;
  }

  async removeUserResponsibility(projectId: string, userId: string, responsibilityType: string): Promise<boolean> {
    const { error } = await supabase
      .from('project_responsibilities')
      .delete()
      .eq('project_id', projectId)
      .eq('user_id', userId)
      .eq('responsibility_type', responsibilityType);

    if (error) {
      console.error('Error removing user responsibility:', error);
      throw error;
    }

    return true;
  }
}