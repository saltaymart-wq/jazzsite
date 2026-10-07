const fs = require('fs');
let code = fs.readFileSync('src/lib/adminService.ts', 'utf-8');

const auditInsertRegex = /try \{\s*await supabase\.from\('audit_slips'\)\.insert\(\[\s*\{\s*id: auditItem\.id,\s*tid: auditItem\.tid,\s*provider: auditItem\.provider,\s*amount: auditItem\.amount,\s*sender_name: auditItem\.senderName,\s*receiver_name: auditItem\.receiverName,\s*user_email: auditItem\.userEmail,\s*user_plan: auditItem\.userPlan,\s*created_at: auditItem\.createdAt,\s*\},\s*\]\);\s*\} catch \(e\) \{\}/;

const replacement = `try {
    const { recordAuditSlipAction } = await import('../app/actions/recordAudit');
    await recordAuditSlipAction(auditItem);
  } catch (e) {}`;

if (code.match(auditInsertRegex)) {
  code = code.replace(auditInsertRegex, replacement);
  fs.writeFileSync('src/lib/adminService.ts', code);
  console.log('adminService.ts updated to use Server Action for Audit Slips');
} else {
  console.log('Regex did not match in adminService.ts');
}
