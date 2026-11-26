import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://kqigysxwgadqewomxnfu.supabase.co';
const supabaseAnonKey = 'sb_publishable_Il4Ik9cz3NCrnIB8wQx8Ug_HveYm0Xb';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
