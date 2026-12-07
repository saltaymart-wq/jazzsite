'use server';

import { supabaseAdmin } from '../../lib/supabase-server';

export async function syncNewUserAction(
  id: string,
  customId: string,
  email: string,
  username: string
) {
  try {
    // Verify the caller's user record actually exists in Supabase Auth with the same email
    const { data: authData, error: authError } = await supabaseAdmin.auth.admin.getUserById(id);
    if (
      authError ||
      !authData?.user ||
      (authData.user.email || '').trim().toLowerCase() !== email.trim().toLowerCase()
    ) {
      return { success: false, error: 'User verification failed.' };
    }

    // Only allow inserting with 'free' plan from this action
    const { error } = await supabaseAdmin.from('profiles').insert([
      {
        id,
        custom_id: customId,
        email: email.trim().toLowerCase(),
        username: username.trim() || email.split('@')[0],
        plan: 'free',
        created_at: new Date().toISOString(),
      },
    ]);

    if (error) {
      // If it's a unique violation (code 23505), the auth trigger already created the row
      if (error.code === '23505') {
        const { error: updateError } = await supabaseAdmin
          .from('profiles')
          .update({
            custom_id: customId,
            username: username.trim() || email.split('@')[0],
          })
          .eq('id', id);

        if (updateError) {
          return { success: false, error: updateError.message };
        }
        return { success: true };
      }
      return { success: false, error: error.message };
    }
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}
