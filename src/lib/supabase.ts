import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://wkkczzrsgakefciaqcqf.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'sb_publishable_Xl8x4zhhuBlP9T5z6M_hnQ_WqNXn_nx';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
