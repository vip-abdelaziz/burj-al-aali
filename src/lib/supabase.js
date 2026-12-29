import { createClient } from '@supabase/supabase-js';

// Read env safely: works in Vite (import.meta.env) and degrades gracefully in any
// sandbox/preview where env vars are not defined (the site then runs in demo mode).
// Real admin security lives here, not in the /dashboard admin path (src/lib/adminAccess.js):
// Supabase Auth sessions + `admin_profiles` roles + Row-Level Security on every table.
const env = (typeof import.meta !== 'undefined' && import.meta.env) || {};

export const SUPABASE_URL = env.VITE_SUPABASE_URL || '';
export const SUPABASE_ANON_KEY = env.VITE_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured =
  /^https:\/\/.+\.supabase\.co/.test(SUPABASE_URL) && SUPABASE_ANON_KEY.length > 20;

export const supabase = isSupabaseConfigured
  ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY, { auth: { persistSession: true, autoRefreshToken: true } })
  : null;
