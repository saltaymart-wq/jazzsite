'use server';

import { createClient } from '@supabase/supabase-js';
import { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } from '../../lib/supabase';
import { supabaseAdmin } from '../../lib/supabase-server';
import { mapProfileRowToUserProfile } from '../../lib/profileMapper';
import { UserProfile } from '../../types/auth';

function escapeIlikePattern(value: string): string {
  return value.replace(/[\\%_]/g, (ch) => `\\${ch}`);
}

async function fetchOrCreateProfileForUser(user: {
  id: string;
  email?: string | null;
  user_metadata?: Record<string, any> | null;
}): Promise<UserProfile | null> {
  const { data: existing, error: selectErr } = await supabaseAdmin
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .maybeSingle();

  if (existing && !selectErr) {
    return mapProfileRowToUserProfile(existing, {
      id: user.id,
      email: user.email || '',
      username: user.user_metadata?.username,
    });
  }

  const email = (user.email || '').trim().toLowerCase();
  const username =
    (typeof user.user_metadata?.username === 'string' && user.user_metadata.username.trim()) ||
    (email ? email.split('@')[0] : 'User');
  const customId = `USR-${Math.floor(1000 + Math.random() * 9000)}`;

  const { data: inserted, error: insertErr } = await supabaseAdmin
    .from('profiles')
    .insert([
      {
        id: user.id,
        custom_id: customId,
        email,
        username,
        plan: 'free',
        created_at: new Date().toISOString(),
      },
    ])
    .select('*')
    .maybeSingle();

  if (inserted && !insertErr) {
    return mapProfileRowToUserProfile(inserted, { id: user.id, email, username });
  }

  if (insertErr?.code === '23505') {
    const { data: retryRow } = await supabaseAdmin
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .maybeSingle();

    if (retryRow) {
      return mapProfileRowToUserProfile(retryRow, { id: user.id, email, username });
    }
  }

  return null;
}

/**
 * Ensures the signed-in user (verified via accessToken) has a row in `profiles`.
 */
export async function ensureUserProfileAction(
  accessToken: string,
  fallbackUsername?: string
): Promise<{ success: boolean; profile?: UserProfile; error?: string }> {
  if (!accessToken) {
    return { success: false, error: 'Missing session token.' };
  }

  try {
    const {
      data: { user },
      error,
    } = await supabaseAdmin.auth.getUser(accessToken);

    if (error || !user) {
      return { success: false, error: 'Unauthorized session.' };
    }

    const profile = await fetchOrCreateProfileForUser({
      id: user.id,
      email: user.email,
      user_metadata: {
        ...user.user_metadata,
        username: user.user_metadata?.username || fallbackUsername,
      },
    });

    if (!profile) {
      return { success: false, error: 'Failed to load or initialize profile.' };
    }

    return { success: true, profile };
  } catch (err: any) {
    return { success: false, error: err?.message || 'Server error while loading profile.' };
  }
}

/**
 * Authenticates a user by username + password without leaking email addresses to unauthenticated callers.
 */
export async function loginWithUsernameAction(
  username: string,
  password: string
): Promise<{
  success: boolean;
  session?: { access_token: string; refresh_token: string };
  profile?: UserProfile;
  error?: string;
}> {
  const cleanUsername = username.trim();
  if (!cleanUsername || !password) {
    return { success: false, error: 'Please enter your username and password.' };
  }

  try {
    const { data: candidates, error: lookupError } = await supabaseAdmin
      .from('profiles')
      .select('email')
      .ilike('username', escapeIlikePattern(cleanUsername))
      .limit(5);

    if (lookupError || !candidates || candidates.length === 0) {
      return { success: false, error: 'Invalid login credentials.' };
    }

    const uniqueEmails = Array.from(
      new Set(
        candidates
          .map((row) => (typeof row.email === 'string' ? row.email.trim().toLowerCase() : ''))
          .filter((email) => email.includes('@'))
      )
    );

    const statelessClient = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
      auth: { autoRefreshToken: false, persistSession: false },
    });

    for (const email of uniqueEmails) {
      const { data, error } = await statelessClient.auth.signInWithPassword({
        email,
        password,
      });

      if (!error && data?.user && data?.session) {
        const profile = await fetchOrCreateProfileForUser(data.user);
        if (!profile) {
          return { success: false, error: 'Failed to load profile. Please try again.' };
        }
        return {
          success: true,
          session: {
            access_token: data.session.access_token,
            refresh_token: data.session.refresh_token,
          },
          profile,
        };
      }
    }

    return { success: false, error: 'Invalid login credentials.' };
  } catch {
    return { success: false, error: 'Network error. Please try again.' };
  }
}
