import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://wkkczzrsgakefciaqcqf.supabase.co';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indra2N6enJzZ2FrZWZjaWFxY3FmIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc5MTI2MjAwMCwiZXhwIjoyMTA2ODM4MDAwfQ.FJnayo4njqvtSZjv2SgtUAPGG7ClsEJsTHV1Rbz_Ep0';

// This client bypasses RLS completely. ONLY use this in Server Actions or API routes.
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  }
});
