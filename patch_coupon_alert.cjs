const fs = require('fs');
let code = fs.readFileSync('src/lib/couponService.ts', 'utf-8');

// Add alert to createCoupon
code = code.replace(
  /await supabase\.from\('coupons'\)\.insert\(\[\s*\{[\s\S]*?\}\,\s*\]\);/,
  `const { error } = await supabase.from('coupons').insert([{
          id: newCoupon.id,
          code: newCoupon.code.trim().toUpperCase(),
          type: newCoupon.type,
          title: newCoupon.title,
          duration_days: newCoupon.durationDays,
          max_uses: newCoupon.maxUses,
          used_count: 0,
          custom_slip_limit: newCoupon.customSlipLimit || null,
          is_active: newCoupon.isActive,
          created_at: newCoupon.createdAt,
          expires_at: newCoupon.expiresAt || null,
          used_by_user_ids: [],
        }]);
      if (error) {
        if (typeof window !== 'undefined') alert('Supabase Insert Error: ' + error.message + ' | Details: ' + error.details);
        console.error('Supabase Insert Error:', error);
      }`
);

fs.writeFileSync('src/lib/couponService.ts', code);
console.log('Added alert to createCoupon');
