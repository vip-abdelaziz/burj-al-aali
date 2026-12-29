// Hidden entry to the admin dashboard.
//
// ⚠️ SECURITY NOTE — this is NOT authentication.
// The utm_* parameters below only decide whether the admin login window is shown at all;
// anyone who has (or guesses, or sees in a shared link / analytics report) this URL can open
// the login form. What actually protects the site is:
//   1. Supabase Auth — a real email + password session is required to sign in;
//   2. `admin_profiles` — the signed-in email must have a role (super_admin or editor);
//   3. Row-Level Security in Supabase — every write is checked server-side against that role
//      (see supabase/schema.sql), so the role matrix in src/lib/permissions.js is enforced
//      even if someone calls the API directly.
// Never rely on this gate to protect data.

const ADMIN_GATE = {
  utm_source: 'linkedin',
  utm_medium: 'organic',
  utm_campaign: 'jan27',
  utm_content: 'p01',
};

// True only when all four parameters are present with these exact values. Extra parameters are
// ignored. Safe during the build-time prerender (no `window`): returns false there.
export function hasSecretAdminAccess(search = typeof window !== 'undefined' ? window.location.search : '') {
  const params = new URLSearchParams(search);
  return Object.entries(ADMIN_GATE).every(([key, value]) => params.get(key) === value);
}
