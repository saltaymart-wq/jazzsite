const fs = require('fs');

let code = fs.readFileSync('src/lib/authService.ts', 'utf-8');

const registerUserRegex = /export const registerUser = async \([\s\S]*?return \{ user: newUser, error: null \};\s*\};/m;

const secureRegister = `export const registerUser = async (
  email: string,
  username: string,
  pass: string
): Promise<{ user: UserProfile | null; error: string | null }> => {
  try {
    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password: pass,
      options: {
        data: { username: username.trim() },
      },
    });

    if (error || !data?.user) {
      return { user: null, error: error?.message || 'Registration failed. Please try again.' };
    }

    const authId = data.user.id;
    const customId = generateCustomUserId();

    // Call server action to securely create profile
    const { syncNewUserAction } = await import('../app/actions/syncNewUser');
    const syncRes = await syncNewUserAction(authId, customId, email.trim(), username.trim());

    if (!syncRes.success) {
      // If profile creation fails, they shouldn't be logged in
      await supabase.auth.signOut();
      return { user: null, error: syncRes.error || 'Failed to setup account profile in database.' };
    }

    const newUser: UserProfile = {
      id: authId,
      customId: customId,
      email: email.trim(),
      username: username.trim() || email.split('@')[0],
      plan: 'free',
      createdAt: new Date().toISOString(),
      expiresAt: null,
      slipsCreatedToday: 0,
      totalSlipsCreated: 0,
    };

    saveCurrentUser(newUser);
    return { user: newUser, error: null };
  } catch (err: any) {
    return { user: null, error: err.message || 'Network error during registration.' };
  }
};`;

if (code.match(registerUserRegex)) {
  code = code.replace(registerUserRegex, secureRegister);
  fs.writeFileSync('src/lib/authService.ts', code);
  console.log('Completely rewrote registerUser for security');
} else {
  console.log('Regex did not match registerUser block');
}
