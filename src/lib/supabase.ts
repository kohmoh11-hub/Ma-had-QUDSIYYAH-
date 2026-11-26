import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://auxuqpnqttqtwcvddope.supabase.co';
const SUPABASE_ANON_KEY = 'auxuqpnqttqtwcvddope';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
