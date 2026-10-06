import { supabase } from './supabase';
import { UserProfile, UserPlan, PLAN_CONFIGS } from '../types/auth';

const USERS_STORAGE_KEY = 'saqib_all_users_v1';
const CURRENT_USER_KEY = 'saqib_current_user_v1';

// Seed demo users if empty
const getInitialUsers = (): UserProfile[] => {
  const saved = localStorage.getItem(USERS_STORAGE_KEY);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to parse users', e);
    }
  }
  return [
    {
      id: 'demo-user-1',
      customId: 'USR-8291',
      email: 'demo@saqibstudio.com',
      username: 'DemoTester',
      plan: 'free',
      createdAt: new Date().toISOString(),
      expiresAt: null,
      slipsCreatedToday: 1,
      totalSlipsCreated: 4,
    },
    {
      id: 'demo-user-2',
      customId: 'USR-4019',
      email: 'pro_merchant@gmail.com',
      username: 'HamzaTrader',
      plan: 'pro',
      createdAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      slipsCreatedToday: 5,
      totalSlipsCreated: 42,
    },
  ];
};

export const getAllUsers = (): UserProfile[] => {
  return getInitialUsers();
};

export const saveUsers = (users: UserProfile[]) => {
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
};

export const getCurrentUser = (): UserProfile | null => {
  const saved = localStorage.getItem(CURRENT_USER_KEY);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (e) {}
  }
  return null;
};

export const saveCurrentUser = (user: UserProfile | null) => {
  if (user) {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(CURRENT_USER_KEY);
  }
};

export const generateCustomUserId = (): string => {
  const randomNum = Math.floor(1000 + Math.random() * 9000);
  return `USR-${randomNum}`;
};

export const registerUser = async (
  email: string,
  username: string,
  pass: string
): Promise<{ user: UserProfile | null; error: string | null }> => {
  const users = getAllUsers();
  
  // Check if email already exists
  if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
    return { user: null, error: 'An account with this email already exists. Please log in.' };
  }

  let authId = 'usr-' + Date.now();

  // Try Supabase Auth SignUp in background/cloud
  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password: pass,
      options: {
        data: { username },
      },
    });
    if (data?.user?.id) {
      authId = data.user.id;
    }
  } catch (err) {
    console.warn('Supabase cloud signup notice:', err);
  }

  const newUser: UserProfile = {
    id: authId,
    customId: generateCustomUserId(),
    email: email.trim(),
    username: username.trim() || email.split('@')[0],
    plan: 'free',
    createdAt: new Date().toISOString(),
    expiresAt: null,
    slipsCreatedToday: 0,
    totalSlipsCreated: 0,
  };

  const updatedUsers = [newUser, ...users];
  saveUsers(updatedUsers);
  saveCurrentUser(newUser);

  // Sync to Supabase profiles table if table exists
  try {
    await supabase.from('profiles').insert([
      {
        id: newUser.id,
        custom_id: newUser.customId,
        email: newUser.email,
        username: newUser.username,
        plan: newUser.plan,
        created_at: newUser.createdAt,
      },
    ]);
  } catch (e) {}

  return { user: newUser, error: null };
};

export const loginUser = async (
  emailOrUsername: string,
  pass: string
): Promise<{ user: UserProfile | null; error: string | null }> => {
  const users = getAllUsers();
  const search = emailOrUsername.trim().toLowerCase();

  // Try Supabase cloud sign-in first if it's an email
  if (emailOrUsername.includes('@')) {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: emailOrUsername.trim(),
        password: pass,
      });
      if (data?.user) {
        let existing = users.find((u) => u.email.toLowerCase() === search || u.id === data.user.id);
        if (!existing) {
          existing = {
            id: data.user.id,
            customId: generateCustomUserId(),
            email: data.user.email || emailOrUsername,
            username: data.user.user_metadata?.username || emailOrUsername.split('@')[0],
            plan: 'free',
            createdAt: new Date().toISOString(),
            expiresAt: null,
            slipsCreatedToday: 0,
            totalSlipsCreated: 0,
          };
          saveUsers([existing, ...users]);
        }
        saveCurrentUser(existing);
        return { user: existing, error: null };
      }
    } catch (e) {}
  }

  // Local/synced user match
  const found = users.find(
    (u) => u.email.toLowerCase() === search || u.username.toLowerCase() === search
  );

  if (!found) {
    return { user: null, error: 'Account not found. Please check your credentials or register.' };
  }

  saveCurrentUser(found);
  return { user: found, error: null };
};

export const updateUserPlanInDb = async (
  userId: string,
  newPlan: UserPlan,
  durationDays = 30
): Promise<UserProfile | null> => {
  const users = getAllUsers();
  let updatedUser: UserProfile | null = null;

  const updatedUsers = users.map((u) => {
    if (u.id === userId || u.customId === userId) {
      const expiresAt =
        newPlan === 'pro'
          ? new Date(Date.now() + durationDays * 24 * 60 * 60 * 1000).toISOString()
          : null;

      updatedUser = {
        ...u,
        plan: newPlan,
        expiresAt,
      };
      return updatedUser;
    }
    return u;
  });

  saveUsers(updatedUsers);

  // If current logged in user was modified, update their local session
  const current = getCurrentUser();
  if (current && (current.id === userId || current.customId === userId) && updatedUser) {
    saveCurrentUser(updatedUser);
  }

  // Cloud sync to Supabase
  try {
    await supabase
      .from('profiles')
      .update({ plan: newPlan })
      .eq('id', userId);
  } catch (e) {}

  return updatedUser;
};

export const syncUserFromCloud = async (user: UserProfile): Promise<UserProfile | null> => {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('plan')
      .eq('id', user.id)
      .single();
      
    if (data && !error && data.plan !== user.plan) {
      const users = getAllUsers();
      let updatedUser: UserProfile | null = null;

      const updatedUsers = users.map((u) => {
        if (u.id === user.id) {
          updatedUser = { ...u, plan: data.plan as UserPlan };
          return updatedUser;
        }
        return u;
      });

      if (updatedUser) {
        saveUsers(updatedUsers);
        saveCurrentUser(updatedUser);
        return updatedUser;
      }
    }
  } catch (e) {
    console.error('Failed to sync user from cloud:', e);
  }
  return null;
};
