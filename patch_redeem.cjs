const fs = require('fs');

let code = fs.readFileSync('src/lib/couponService.ts', 'utf-8');

const replacement = `export async function redeemCoupon(
  code: string,
  user: UserProfile
): Promise<CouponRedemptionResult> {
  try {
    const { userRedeemCouponAction } = await import('../app/actions/userRedeemCoupon');
    const result = await userRedeemCouponAction(user.id, code);

    if (!result.success) {
      return { success: false, message: result.message };
    }

    // Update User Profile Locally
    const targetPlan = result.targetPlan as UserPlan || 'free';
    const updatedUser: UserProfile = {
      ...user,
      plan: targetPlan,
      expiresAt: result.expiresAt || null,
      customDailyLimit: result.customLimit,
      redeemedCouponCode: code.toUpperCase(),
    };

    saveCurrentUser(updatedUser);

    // Update in all users list locally
    const allUsers = getAllUsers();
    const updatedAllUsers = allUsers.map((u) => (u.id === user.id ? updatedUser : u));
    saveUsers(updatedAllUsers);

    return {
      success: true,
      message: \`Congratulations! \${targetPlan.toUpperCase()} access unlocked successfully!\`,
      planActivated: targetPlan,
    };
  } catch (err) {
    console.error('Redeem error:', err);
    return { success: false, message: 'Server error while redeeming coupon. Please try again.' };
  }
}`;

// We need to replace the entire export async function redeemCoupon block.
const regex = /export async function redeemCoupon\([\s\S]*?return \{\s*success: true,\s*message:[\s\S]*?planActivated: targetPlan,\s*\};\s*\}/;

code = code.replace(regex, replacement);

// Also we need to add import if needed, but we used dynamic import.

fs.writeFileSync('src/lib/couponService.ts', code);
console.log('Replaced redeemCoupon in couponService.ts');
