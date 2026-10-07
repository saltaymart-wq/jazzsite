const fs = require('fs');

let code = fs.readFileSync('src/lib/authService.ts', 'utf-8');

const loginUserFullRegex = /export const loginUser = async \([\s\S]*?return \{ user: null, error: 'Invalid email or password\.' \};\s*\};/m;

const secureLogin = `export const loginUser = async (
  emailOrUsername: string,
  pass: string
): Promise<{ user: UserProfile | null; error: string | null }> => {
  const search = emailOrUsername.trim().toLowerCase();

  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: search,
      password: pass,
    });

    if (error || !data?.user) {
      return { user: null, error: error?.message || 'Invalid login credentials.' };
    }

    // Fetch their real profile from Supabase profiles table
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', data.user.id)
      .single();

    if (profileError || !profile) {
      return { user: null, error: 'Profile not found. Please contact support.' };
    }

    const authProfile: UserProfile = {
      id: profile.id,
      customId: profile.custom_id,
      email: profile.email,
      username: profile.username,
      plan: profile.plan,
      createdAt: profile.created_at,
      expiresAt: profile.expires_at || null,
      customDailyLimit: profile.custom_daily_limit,
      slipsCreatedToday: 0,
      totalSlipsCreated: 0,
    };

    saveCurrentUser(authProfile);
    return { user: authProfile, error: null };

  } catch (err: any) {
    return { user: null, error: 'Network error. Please try again.' };
  }
};`;

if (code.match(loginUserFullRegex)) {
  code = code.replace(loginUserFullRegex, secureLogin);
  fs.writeFileSync('src/lib/authService.ts', code);
  console.log('Completely rewrote loginUser for security');
} else {
  console.log('Regex did not match loginUser block');
}
