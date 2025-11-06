import { BaseService } from './baseService';
import { ProjectMember } from '@/types/database';
import { supabase } from '@/lib/database/client';

export class ProjectMemberService extends BaseService<ProjectMember> {
  constructor() {
    super('project_members');
  }

  async createProjectMember(projectMemberData: Omit<ProjectMember, 'id' | 'created_at'>): Promise<ProjectMember | null> {
    return this.create(projectMemberData);
  }

  async findProjectMemberById(id: string): Promise<ProjectMember | null> {
    return this.findById(id);
  }

  async getAllProjectMembers(options?: any) {
    return this.findAll(options);
  }

  async updateProjectMember(id: string, projectMemberData: Partial<ProjectMember>): Promise<ProjectMember | null> {
    return this.update(id, projectMemberData);
  }

  async deleteProjectMember(id: string): Promise<boolean> {
    return this.delete(id);
  }

  // Custom methods
  async getProjectMembersByProject(projectId: string) {
    const { data, count, error } = await supabase
      .from('project_members')
      .select('*', { count: 'exact' })
      .eq('project_id', projectId)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error getting project members by project:', error);
      throw error;
    }

    return { data: data as ProjectMember[], count };
  }

  async getProjectMembersByUser(userId: string) {
    const { data, count, error } = await supabase
      .from('project_members')
      .select('*', { count: 'exact' })
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error getting project members by user:', error);
      throw error;
    }

    return { data: data as ProjectMember[], count };
  }

  async getProjectMembersByRole(role: string) {
    const { data, count, error } = await supabase
      .from('project_members')
      .select('*', { count: 'exact' })
      .eq('role', role)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error getting project members by role:', error);
      throw error;
    }

    return { data: data as ProjectMember[], count };
  }

  async getProjectMembersWithDetails(projectId: string) {
    const { data, error } = await supabase
      .from('project_members')
      .select(`
        *,
        user:auth_users!project_members_user_id_fkey (
          id,
          email,
          user_metadata
        )
      `)
      .eq('project_id', projectId)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error getting project members with details:', error);
      throw error;
    }

    return data;
  }

  async updateProjectMemberRole(projectMemberId: string, role: string): Promise<ProjectMember | null> {
    const { data, error } = await supabase
      .from('project_members')
      .update({ role })
      .eq('id', projectMemberId)
      .select()
      .single();

    if (error) {
      console.error('Error updating project member role:', error);
      throw error;
    }

    return data as ProjectMember;
  }

  async addMemberToProject(projectId: string, userId: string, role: string = 'staff'): Promise<ProjectMember | null> {
    const { data, error } = await supabase
      .from('project_members')
      .insert({
        project_id: projectId,
        user_id: userId,
        role
      })
      .select()
      .single();

    if (error) {
      console.error('Error adding member to project:', error);
      throw error;
    }

    return data as ProjectMember;
  }

  async removeMemberFromProject(projectId: string, userId: string): Promise<boolean> {
    const { error } = await supabase
      .from('project_members')
      .delete()
      .eq('project_id', projectId)
      .eq('user_id', userId);

    if (error) {
      console.error('Error removing member from project:', error);
      throw error;
    }

    return true;
  }
}