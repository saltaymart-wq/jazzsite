'use server';
import {
  clearAdminPinCookie,
  fetchConfiguredAdminPin,
  hasValidAdminSessionCookie,
  setAdminPinCookie,
} from '../../lib/adminAuth';

export async function verifyAdminLogin(pin: string): Promise<boolean> {
  const trimmedPin = pin.trim();
  if (!trimmedPin) return false;

  const validPin = await fetchConfiguredAdminPin();
  if (!validPin || trimmedPin !== validPin) {
    return false;
  }

  await setAdminPinCookie(trimmedPin);
  return true;
}

export async function verifyExistingAdminSession(): Promise<boolean> {
  return hasValidAdminSessionCookie();
}

export async function logoutAdminSession(): Promise<void> {
  await clearAdminPinCookie();
}