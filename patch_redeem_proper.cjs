const fs = require('fs');

let code = fs.readFileSync('src/lib/couponService.ts', 'utf-8');

const startIndex = code.indexOf('export async function redeemCoupon(');
if (startIndex !== -1) {
  // Find the end of the function (since it's the last function in the file or followed by something else)
  // Let's just truncate the file and write the new function!
  code = code.substring(0, startIndex);
  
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
  
  code += replacement;
  fs.writeFileSync('src/lib/couponService.ts', code);
  console.log('Replaced redeemCoupon completely');
} else {
  console.log('Could not find redeemCoupon');
}
