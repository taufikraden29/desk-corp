import { BaseService } from './baseService';
import { Account } from '@/types/database';
import { supabase } from '@/lib/database/client';

export class AccountService extends BaseService<Account> {
  constructor() {
    super('accounts');
  }

  async createAccount(accountData: Omit<Account, 'id' | 'created_at' | 'updated_at'>): Promise<Account | null> {
    return this.create(accountData);
  }

  async findAccountById(id: string): Promise<Account | null> {
    return this.findById(id);
  }

  async findAccountByUserId(userId: string): Promise<Account | null> {
    const { data, error } = await supabase
      .from(this.tableName)
      .select('*')
      .eq('user_id', userId)
      .single();

    if (error) {
      console.error(`Error finding account by user ID: ${error.message}`);
      return null;
    }

    return data as Account;
  }

  async getAllAccounts(options?: any) {
    let query = supabase.from(this.tableName).select('*', { count: 'exact' });

    if (options?.limit) query.limit(options.limit);
    if (options?.offset) query.range(options.offset, options.offset + options.limit - 1);
    if (options?.sortBy) query.order(options.sortBy, { ascending: options.sortDir !== 'desc' });

    const { data, count, error } = await query;

    if (error) {
      console.error(`Error getting all accounts: ${error.message}`);
      return { data: [], count: 0 };
    }

    return { data: data as Account[], count };
  }

  async updateAccount(id: string, accountData: Partial<Account>): Promise<Account | null> {
    return this.update(id, accountData);
  }

  async updateAccountByUserId(userId: string, accountData: Partial<Account>): Promise<Account | null> {
    const { data, error } = await supabase
      .from(this.tableName)
      .update(accountData)
      .eq('user_id', userId)
      .select()
      .single();

    if (error) {
      console.error(`Error updating account by user ID: ${error.message}`);
      return null;
    }

    return data as Account;
  }

  async deleteAccount(id: string): Promise<boolean> {
    return this.delete(id);
  }

  async getAccountsByDepartment(department: string) {
    const { data, error } = await supabase
      .from(this.tableName)
      .select('*')
      .eq('department', department);

    if (error) {
      console.error(`Error getting accounts by department: ${error.message}`);
      return [];
    }

    return data as Account[];
  }

  async getActiveAccounts() {
    const { data, error } = await supabase
      .from(this.tableName)
      .select('*')
      .eq('is_active', true);

    if (error) {
      console.error(`Error getting active accounts: ${error.message}`);
      return [];
    }

    return data as Account[];
  }

  async searchAccounts(searchTerm: string) {
    const { data, error } = await supabase
      .from(this.tableName)
      .select('*')
      .or(
        `full_name.ilike.%${searchTerm}%,job_title.ilike.%${searchTerm}%,department.ilike.%${searchTerm}%,employee_id.ilike.%${searchTerm}%`
      );

    if (error) {
      console.error(`Error searching accounts: ${error.message}`);
      return [];
    }

    return data as Account[];
  }

  async updateLastLogin(userId: string): Promise<Account | null> {
    return this.updateAccountByUserId(userId, {
      last_login: new Date().toISOString()
    });
  }
}