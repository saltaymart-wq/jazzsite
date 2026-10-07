const fs = require('fs');

let code = fs.readFileSync('src/components/UpgradeModal.tsx', 'utf-8');

// Add onOpenCoupon to interface
code = code.replace(
  /onClose: \(\) => void;\n\}/,
  "onClose: () => void;\n  onOpenCoupon?: () => void;\n}"
);

// Add onOpenCoupon to props
code = code.replace(
  /export const UpgradeModal: React\.FC<UpgradeModalProps> = \(\{ user, adminSettings, onClose \}\) => \{/,
  "export const UpgradeModal: React.FC<UpgradeModalProps> = ({ user, adminSettings, onClose, onOpenCoupon }) => {"
);

// Add Coupon button at the bottom of the modal (before the final </div></div>)
// Let's find the end of the return statement
const endAnchor = "</div>\n    </div>\n  );\n};";

const couponSection = `
        {onOpenCoupon && (
          <div className="mt-6 text-center border-t border-gray-100 pt-6">
            <p className="text-sm text-gray-500 mb-2">Have a Promo / Coupon Code?</p>
            <button
              onClick={onOpenCoupon}
              className="px-6 py-2 bg-amber-50 text-amber-700 font-bold rounded-xl border border-amber-200 hover:bg-amber-100 transition-colors"
            >
              Redeem Coupon Code
            </button>
          </div>
        )}
`;

if (code.includes(endAnchor)) {
  code = code.replace(endAnchor, couponSection + endAnchor);
} else {
  // Try another anchor
  const altEndAnchor = "</div>\n      </div>\n    </div>\n  );\n};";
  if (code.includes(altEndAnchor)) {
    code = code.replace(altEndAnchor, couponSection + altEndAnchor);
  } else {
    // Let's just append before the last two divs
    const lastDivs = code.lastIndexOf("</div>");
    const secondLastDivs = code.lastIndexOf("</div>", lastDivs - 1);
    code = code.substring(0, secondLastDivs) + couponSection + code.substring(secondLastDivs);
  }
}

fs.writeFileSync('src/components/UpgradeModal.tsx', code);
console.log('Modified UpgradeModal.tsx');
