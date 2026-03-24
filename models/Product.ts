import { supabase } from '../config/supabaseClient';

export interface Product {
    id: string;
    userId: string;
    url: string;
    name: string;
    description: string;
    features: string[];
    createdAt: string;
  }
  
  export const saveProduct = async (product: Omit<Product, 'id' | 'createdAt'>): Promise<Product | null> => {
    const { data, error } = await supabase
      .from('products')
      .insert([product])
      .select()
      .single();

    if (error) {
      console.error('Error saving product:', error.message);
      return null;
    }

    return data as Product;
  };

  export const getProductById = async (id: string): Promise<Product | null> => {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      console.error(`Error fetching product ${id}:`, error.message);
      return null;
    }

    return data as Product;
  };

  export const getProductsByUserId = async (userId: string): Promise<Product[]> => {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('userId', userId);

    if (error) {
      console.error(`Error fetching products for user ${userId}:`, error.message);
      return [];
    }

    return data as Product[];
  };
