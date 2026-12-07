import { cookies, headers } from 'next/headers';
import { supabaseAdmin } from './supabase-server';

const ADMIN_PIN_COOKIE = 'saqib_admin_pin';
const ADMIN_COOKIE_MAX_AGE = 86400; // 24 hours

async function isHttpsRequest(): Promise<boolean> {
  const headerStore = await headers();
  const forwardedProto = headerStore.get('x-forwarded-proto');
  if (forwardedProto) {
    return forwardedProto.split(',')[0].trim() === 'https';
  }
  const origin = headerStore.get('origin') || headerStore.get('referer') || '';
  if (origin.startsWith('https://')) {
    return true;
  }
  return process.env.VERCEL === '1';
}

export async function fetchConfiguredAdminPin(): Promise<string | null> {
  const { data } = await supabaseAdmin
    .from('admin_settings')
    .select('admin_pin')
    .maybeSingle();

  return data?.admin_pin || null;
}

export async function hasValidAdminSessionCookie(): Promise<boolean> {
  const cookieStore = await cookies();
  const pin = cookieStore.get(ADMIN_PIN_COOKIE)?.value;
  if (!pin) return false;

  const validPin = await fetchConfiguredAdminPin();
  return Boolean(validPin && pin === validPin);
}

export async function verifyAdminPinCookie(): Promise<void> {
  const cookieStore = await cookies();
  const pin = cookieStore.get(ADMIN_PIN_COOKIE)?.value;

  if (!pin) {
    throw new Error('Unauthorized: No admin PIN provided');
  }

  const validPin = await fetchConfiguredAdminPin();
  if (!validPin || pin !== validPin) {
    throw new Error('Unauthorized: Invalid admin PIN');
  }
}

export async function setAdminPinCookie(pin: string): Promise<void> {
  const cookieStore = await cookies();
  const secure = await isHttpsRequest();
  cookieStore.set(ADMIN_PIN_COOKIE, pin, {
    path: '/',
    maxAge: ADMIN_COOKIE_MAX_AGE,
    httpOnly: true,
    sameSite: 'lax',
    secure,
  });
}

export async function clearAdminPinCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_PIN_COOKIE);
}

export function getJwtSecretBytes(): Uint8Array | null {
  const secret = process.env.JWT_SECRET;
  if (!secret) return null;
  return new TextEncoder().encode(secret);
}
