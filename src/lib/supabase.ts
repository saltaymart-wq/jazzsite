import { createClient } from '@supabase/supabase-js';

// Keys hardcoded directly - no process.env dependency
export const SUPABASE_URL = 'https://wkkczzrsgakefciaqcqf.supabase.co';
export const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_Xl8x4zhhuBlP9T5z6M_hnQ_WqNXn_nx';

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);
