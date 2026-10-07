import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://wkkczzrsgakefciaqcqf.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indra2N6enJzZ2FrZWZjaWFxY3FmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTEyNjIwMDAsImV4cCI6MjEwNjgzODAwMH0.FuNU_RhHYd4i7_VrPkWReAT2e8xPoo7lMiYcK_Gv8XA';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
