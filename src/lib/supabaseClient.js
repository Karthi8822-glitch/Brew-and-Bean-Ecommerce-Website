import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://cqljxfsvimwoerqplzkr.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNxbGp4ZnN2aW13b2VycXBsemtyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTI5MjYwOTEsImV4cCI6MjEwODUwMjA5MX0.M4FP1kCQZo7NvtePmrPvByIxXIzyyqWmuiNvV0shNCA';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});
