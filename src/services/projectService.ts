import { BaseService } from './baseService';
import { Project } from '@/types/database';
import { supabase } from '@/lib/database/client';

export class ProjectService extends BaseService<Project> {
  constructor() {
    super('projects');
  }

  async createProject(projectData: Omit<Project, 'id' | 'created_at' | 'updated_at'>): Promise<Project | null> {
    return this.create(projectData);
  }

  async findProjectById(id: string): Promise<Project | null> {
    return this.findById(id);
  }

  async getAllProjects(options?: any) {
    return this.findAll(options);
  }

  async updateProject(id: string, projectData: Partial<Project>): Promise<Project | null> {
    return this.update(id, projectData);
  }

  async deleteProject(id: string): Promise<boolean> {
    return this.delete(id);
  }

  // Custom methods
  async getProjectsByDivision(divisionId: string) {
    const { data, count, error } = await supabase
      .from('projects')
      .select('*', { count: 'exact' })
      .eq('division_id', divisionId)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error getting projects by division:', error);
      throw error;
    }

    return { data: data as Project[], count };
  }

  async getProjectsByOwner(ownerId: string) {
    const { data, count, error } = await supabase
      .from('projects')
      .select('*', { count: 'exact' })
      .eq('owner_id', ownerId)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error getting projects by owner:', error);
      throw error;
    }

    return { data: data as Project[], count };
  }

  async getProjectWithDetails(id: string) {
    const { data, error } = await supabase
      .from('projects')
      .select(`
        *,
        division:divisions!projects_division_id_fkey (
          id,
          name,
          company_id
        ),
        owner:auth_users!projects_owner_id_fkey (
          id,
          email,
          user_metadata
        ),
        pic:auth_users!projects_pic_id_fkey (
          id,
          email,
          user_metadata
        ),
        coordinator:auth_users!projects_coordinator_id_fkey (
          id,
          email,
          user_metadata
        )
      `)
      .eq('id', id)
      .single();

    if (error) {
      console.error('Error getting project with details:', error);
      throw error;
    }

    return data;
  }

  async updateProjectProgress(id: string, progress: number): Promise<Project | null> {
    if (progress < 0 || progress > 100) {
      throw new Error('Progress must be between 0 and 100');
    }

    const { data, error } = await supabase
      .from('projects')
      .update({ 
        progress, 
        updated_at: new Date().toISOString() 
      })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Error updating project progress:', error);
      throw error;
    }

    return data as Project;
  }
}