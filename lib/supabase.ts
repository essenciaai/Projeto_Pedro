import { createClient, type SupabaseClient } from '@supabase/supabase-js';

let client: SupabaseClient | undefined;

export function getSupabase() {
  const url = import.meta.env.VITE_SUPABASE_URL;
  const publicKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
  if (!url || !publicKey) throw new Error('Configuração do Supabase ausente.');

  client ??= createClient(url, publicKey, { auth: { persistSession: false } });
  return client;
}
