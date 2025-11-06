import { supabase } from '@/lib/database/client';

export interface PaginationOptions {
  page?: number;
  limit?: number;
}

export interface FilterOptions {
  [key: string]: any;
}

export interface SortOptions {
  column: string;
  order: 'asc' | 'desc';
}

export interface QueryOptions extends PaginationOptions {
  filters?: FilterOptions;
  sort?: SortOptions;
}

export abstract class BaseService<T> {
  protected tableName: string;

  constructor(tableName: string) {
    this.tableName = tableName;
  }

  async create(data: Partial<T>): Promise<T | null> {
    const { data: result, error } = await supabase
      .from(this.tableName)
      .insert(data)
      .select()
      .single();

    if (error) {
      console.error(`Error creating ${this.tableName}:`, error);
      throw error;
    }

    return result as T;
  }

  async findById(id: string): Promise<T | null> {
    const { data, error } = await supabase
      .from(this.tableName)
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      console.error(`Error finding ${this.tableName} by id:`, error);
      return null;
    }

    return data as T;
  }

  async findAll(options?: QueryOptions): Promise<{ data: T[]; count: number | null }> {
    let query = supabase.from(this.tableName).select('*', { count: 'exact' });

    // Apply filters
    if (options?.filters) {
      Object.entries(options.filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          query = query.eq(key, value);
        }
      });
    }

    // Apply sorting
    if (options?.sort) {
      query = query.order(options.sort.column, { ascending: options.sort.order === 'asc' });
    } else {
      // Default sorting by created_at descending
      query = query.order('created_at', { ascending: false });
    }

    // Apply pagination
    if (options?.page !== undefined && options?.limit !== undefined) {
      const offset = (options.page - 1) * options.limit;
      query = query.range(offset, offset + options.limit - 1);
    }

    const { data, count, error } = await query;

    if (error) {
      console.error(`Error finding all ${this.tableName}:`, error);
      throw error;
    }

    return { data: data as T[], count };
  }

  async update(id: string, data: Partial<T>): Promise<T | null> {
    const { data: result, error } = await supabase
      .from(this.tableName)
      .update(data)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error(`Error updating ${this.tableName}:`, error);
      throw error;
    }

    return result as T;
  }

  async delete(id: string): Promise<boolean> {
    const { error } = await supabase
      .from(this.tableName)
      .delete()
      .eq('id', id);

    if (error) {
      console.error(`Error deleting ${this.tableName}:`, error);
      return false;
    }

    return true;
  }
}