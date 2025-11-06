import { BaseService } from './baseService';
import { Company } from '@/types/database';
import { supabase } from '@/lib/database/client';

export class CompanyService extends BaseService<Company> {
  constructor() {
    super('companies');
  }

  async createCompany(companyData: Omit<Company, 'id' | 'created_at' | 'updated_at'>): Promise<Company | null> {
    return this.create(companyData);
  }

  async findCompanyById(id: string): Promise<Company | null> {
    return this.findById(id);
  }

  async getAllCompanies(options?: any) {
    return this.findAll(options);
  }

  async updateCompany(id: string, companyData: Partial<Company>): Promise<Company | null> {
    return this.update(id, companyData);
  }

  async deleteCompany(id: string): Promise<boolean> {
    return this.delete(id);
  }

  // Custom methods
  async getCompanyWithSettings(id: string): Promise<Company | null> {
    const { data, error } = await supabase
      .from('companies')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      console.error('Error getting company with settings:', error);
      return null;
    }

    return data as Company;
  }

  async updateCompanySettings(id: string, settings: any): Promise<Company | null> {
    const { data, error } = await supabase
      .from('companies')
      .update({ settings, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Error updating company settings:', error);
      throw error;
    }

    return data as Company;
  }
}