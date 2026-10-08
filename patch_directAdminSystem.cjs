const fs = require('fs');

let code = fs.readFileSync('src/app/actions/directAdminSystem.ts', 'utf-8');

// Update adminUpdateUserPlan
const oldUpdate = `export async function adminUpdateUserPlan(userId: string, newPlan: string, customDailyLimit?: number) {
  await verifyAdmin();
  const payload: any = { plan: newPlan };
  if (newPlan === 'pro') payload.expires_at = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();
  if (customDailyLimit !== undefined) payload.custom_daily_limit = customDailyLimit;
  
  const { error } = await supabaseAdmin.from('profiles').update(payload).or(\`id.eq.\${userId},custom_id.eq.\${userId},email.eq.\${userId}\`);
  return { error };
}`;

const newUpdate = `export async function adminUpdateUserPlan(userId: string, newPlan: string, customDailyLimit?: number, expiresAt?: string | null) {
  await verifyAdmin();
  const payload: any = { plan: newPlan };
  
  if (expiresAt !== undefined) {
    payload.expires_at = expiresAt;
  } else if (newPlan === 'pro') {
    payload.expires_at = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();
  } else if (newPlan === 'premium') {
    payload.expires_at = null; // Default premium to lifetime if not provided
  }

  if (customDailyLimit !== undefined) payload.custom_daily_limit = customDailyLimit;
  
  // Use eq('id') instead of .or to prevent VARCHAR length constraint errors
  const { error } = await supabaseAdmin.from('profiles').update(payload).eq('id', userId);
  
  if (error) {
    console.error('adminUpdateUserPlan error:', error);
    throw new Error(error.message);
  }
  return { error: null };
}`;

// Update adminDeleteUser
const oldDelete = `export async function adminDeleteUser(userId: string) {
  await verifyAdmin();
  const { error } = await supabaseAdmin.from('profiles').delete().or(\`id.eq.\${userId},custom_id.eq.\${userId},email.eq.\${userId}\`);
  return { error };
}`;

const newDelete = `export async function adminDeleteUser(userId: string) {
  await verifyAdmin();
  const { error } = await supabaseAdmin.from('profiles').delete().eq('id', userId);
  
  if (error) {
    console.error('adminDeleteUser error:', error);
    throw new Error(error.message);
  }
  return { error: null };
}`;

code = code.replace(oldUpdate, newUpdate);
code = code.replace(oldDelete, newDelete);

fs.writeFileSync('src/app/actions/directAdminSystem.ts', code);
console.log('Fixed directAdminSystem.ts');
