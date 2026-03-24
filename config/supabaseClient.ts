import { createClient } from '@supabase/supabase-js';
import { config } from './config';

if (!config.supabase.url || !config.supabase.anonKey) {
  console.warn('Supabase URL or Anon Key is missing. Supabase integration may not work correctly.');
}

export const supabase = createClient(
  config.supabase.url,
  config.supabase.anonKey
);
