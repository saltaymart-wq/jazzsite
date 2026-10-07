const fs = require('fs');

let code = fs.readFileSync('src/lib/couponService.ts', 'utf-8');

const startIndex = code.indexOf('export async function redeemCoupon(');
const endIndex = code.indexOf('export function generate4DigitProCode()');

if (startIndex !== -1 && endIndex !== -1) {
  // Extract the part to keep before
  const before = code.substring(0, startIndex);
  
  // Extract the part to keep after, including JSDoc
  // The JSDoc for generate4DigitProCode is right before it.
  const beforeGenerateFunc = code.lastIndexOf('/**', endIndex);
  const after = code.substring(beforeGenerateFunc);
  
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
}

`;
  
  fs.writeFileSync('src/lib/couponService.ts', before + replacement + after);
  console.log('Replaced redeemCoupon perfectly');
} else {
  console.log('Could not find boundaries');
}
