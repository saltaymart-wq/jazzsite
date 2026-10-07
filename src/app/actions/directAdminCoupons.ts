'use server';
import { supabaseAdmin } from '../../lib/supabase-server';

export async function adminFetchCoupons() {
  const { data, error } = await supabaseAdmin.from('coupons').select('*').order('created_at', { ascending: false });
  return { data, error };
}

export async function adminCreateCoupon(payload: any) {
  const { data, error } = await supabaseAdmin.from('coupons').insert([payload]);
  return { data, error };
}

export async function adminUpdateCoupon(id: string, payload: any) {
  const { data, error } = await supabaseAdmin.from('coupons').update(payload).eq('id', id);
  return { data, error };
}

export async function adminDeleteCoupon(id: string) {
  const { data, error } = await supabaseAdmin.from('coupons').delete().eq('id', id);
  return { data, error };
}
