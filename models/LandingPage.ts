import { supabase } from '../config/supabaseClient';

export interface LandingPage {
    id: string;
    userId: string;
    productId: string;
    title: string;
    content: string; // Could be JSON representing the page structure
    theme: string;
    status: 'draft' | 'published';
    createdAt: string;
    updatedAt: string;
  }
  
  export const saveLandingPage = async (page: Omit<LandingPage, 'id' | 'createdAt' | 'updatedAt'>): Promise<LandingPage | null> => {
    const { data, error } = await supabase
      .from('landing_pages')
      .insert([page])
      .select()
      .single();

    if (error) {
      console.error('Error saving landing page:', error.message);
      return null;
    }

    return data as LandingPage;
  };

  export const getLandingPageById = async (id: string): Promise<LandingPage | null> => {
    const { data, error } = await supabase
      .from('landing_pages')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      console.error(`Error fetching landing page ${id}:`, error.message);
      return null;
    }

    return data as LandingPage;
  };

  export const getLandingPagesByUserId = async (userId: string): Promise<LandingPage[]> => {
    const { data, error } = await supabase
      .from('landing_pages')
      .select('*')
      .eq('userId', userId);

    if (error) {
      console.error(`Error fetching landing pages for user ${userId}:`, error.message);
      return [];
    }

    return data as LandingPage[];
  };
