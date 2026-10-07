'use server';

import { supabaseAdmin } from '../../lib/supabase-server';

export async function syncNewUserAction(
  id: string,
  customId: string,
  email: string,
  username: string
) {
  try {
    // Only allow inserting with 'free' plan from this action
    await supabaseAdmin.from('profiles').insert([
      {
        id,
        custom_id: customId,
        email,
        username,
        plan: 'free',
        created_at: new Date().toISOString(),
      },
    ]);
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}
