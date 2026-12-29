// Hidden entry to the admin dashboard: https://burjalaali.com/dashboard
//
// ⚠️ SECURITY NOTE — this is NOT authentication.
// The /dashboard path only decides whether the admin login window is shown at all; anyone who
// types or guesses the address can open the login form. What actually protects the site is:
//   1. Supabase Auth — a real email + password session is required to sign in;
//   2. `admin_profiles` — the signed-in email must have a role (super_admin or editor);
//   3. Row-Level Security in Supabase — every write is checked server-side against that role
//      (see supabase/schema.sql), so the role matrix in src/lib/permissions.js is enforced
//      even if someone calls the API directly.
// Never rely on this path to protect data. The path is kept out of search engines by
// public/robots.txt (Disallow) and public/_headers (X-Robots-Tag: noindex).

export const ADMIN_PATH = '/dashboard';

// True only on /dashboard (a trailing slash is accepted). Safe during the build-time
// prerender (no `window`): returns false there.
export function isAdminPath(pathname = typeof window !== 'undefined' ? window.location.pathname : '') {
  return pathname.replace(/\/+$/, '') === ADMIN_PATH;
}
