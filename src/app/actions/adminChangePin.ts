'use server';
import { supabaseAdmin } from '../../lib/supabase-server';
import { setAdminPinCookie, verifyAdminPinCookie } from '../../lib/adminAuth';

export async function adminChangePin(newPin: string) {
  await verifyAdminPinCookie();

  // Update PIN in DB
  const { error } = await supabaseAdmin
    .from('admin_settings')
    .update({ admin_pin: newPin })
    .eq('id', 'global');

  if (error) throw error;

  // Update session cookie to new PIN so they don't get logged out immediately
  await setAdminPinCookie(newPin);

  return true;
}
