# مؤسسة برج الأعالي للأمن والسلامة — Burj Al Aali For Security & Safety Est.

Corporate B2B website for **burjalaali.com**: React 18 + Vite + Tailwind CSS + lucide-react, with a built-in role-based admin dashboard and an optional Supabase backend.

- Arabic-first (`dir="rtl"`, Cairo font), light mode by default + dark mode toggle
- Sections: Hero (photo background, real logo) · Stats strip · About · Services (specs modal + «طلب عرض سعر») · Sectors · Certificates & reports (priced) · Free inspection request form · AMC maintenance plans · Works gallery · 71 clients (profile order, search + filter) · Why us · Accreditations · Leadership team · CTA band · RFQ form (WhatsApp / email) · Contact + Google Maps · Footer
- One phone / WhatsApp number everywhere: +966 56 163 7871
- Floating WhatsApp button, SEO meta, canonical, `Organization`/`LocalBusiness` JSON-LD, `robots.txt`, `sitemap.xml`
- Admin dashboard (footer → «دخول الإدارة») with two roles enforced in the UI, in the service layer **and** in Supabase RLS

## Quick start

```bash
npm install
npm run dev
```

Without Supabase keys the site runs in **demo mode** (content saved in the browser's localStorage). Demo admin accounts:

| Role | Email | Password |
| --- | --- | --- |
| Super Admin (الأدمن الأساسي) | `super@burjalaali.com` | `Super@2025` |
| Editor (محرر) | `editor@burjalaali.com` | `Editor@2025` |

Demo accounts only exist in demo mode; once Supabase is configured, login uses Supabase Auth.

## Project structure

```
index.html                     SEO meta, canonical, JSON-LD, fonts
netlify.toml                   Netlify build settings, SPA fallback, asset caching
public/_redirects              301s for old pages + SPA fallback (Netlify)
public/_headers                noindex header for /admin (Netlify)
.env.example                   VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY
supabase/schema.sql            Tables + RLS + role helpers + first super admin
supabase/seed.sql              Default content (generated: node scripts/generate-seed.mjs)
src/
  data/companyData.js          All default content: texts, services, sectors, clients, contact
  lib/supabase.js              Safe client init (null when env keys are missing)
  lib/permissions.js           RBAC matrix (single source of truth)
  lib/contact.js               tel / WhatsApp / Maps link helpers
  data/extraContent.js         Owner-approved copy for the v3 sections (hero, certificates, team, clients…)
  services/contentService.js   Async CRUD + auth + image upload; Supabase or local fallback
  services/collections.js      One config per editable list (table, permissions, editor fields)
  lib/asset.js                 Resolves public/ images (embedded copies in the single-file preview)
  context/SiteContext.jsx      Reactive store, theme, session, quote preselection
  components/brand/            SVG logo, WhatsApp icon
  components/layout/           Navbar, Footer, FloatingWhatsApp
  components/sections/         Hero, About, Services, Sectors, Clients, QuoteForm, Contact
  components/admin/            AdminPortal, AdminLogin, Texts/Services/Clients/Settings/Admins tabs
  components/ui/               Modal, SectionHeader, Icon registry
```

## Admin access (hidden link)

There is no public admin button. The admin login window opens only on the gated link:

```
https://burjalaali.com/?utm_source=linkedin&utm_medium=organic&utm_campaign=jan27&utm_content=p01
```

`hasSecretAdminAccess()` in `src/lib/adminAccess.js` checks those four parameters; without all of them the admin window is never rendered and its code is never downloaded. Close it with ✕ or Esc; reopen by loading the link again.

**This link is a convenience gate, not authentication.** Anyone who has the link (for example if it is posted publicly or appears in analytics) can see the login form. Data stays protected by Supabase Auth (real email + password), the role in `admin_profiles` (super_admin / editor) and Row-Level Security on every table.

## Permissions

| Action | Super Admin | Editor |
| --- | :-: | :-: |
| Edit site texts (hero, about, vision…) | ✅ | ✅ |
| Rename service/product, edit description, specs, reference price | ✅ | ✅ |
| Add new projects / clients | ✅ | ✅ |
| Add / delete services, change icon, show/hide prices | ✅ | — |
| Edit / delete / feature existing clients | ✅ | — |
| Contact details, WhatsApp, address, global price display | ✅ | — |
| Add / remove admins, change roles | ✅ | — |
| Certificates, AMC plans: edit texts and prices | ✅ | ✅ |
| Certificates, AMC plans: add / delete / reorder, show/hide price, featured plan | ✅ | — |
| Team, gallery, accreditations: edit names, bios, captions, texts | ✅ | ✅ |
| Team, gallery, accreditations: add / delete / reorder, upload or change photos | ✅ | — |

The same rules are enforced in three places: the dashboard UI, `src/services/contentService.js` (`assertCan`), and Supabase (RLS policies + `enforce_editor_fields` triggers in `supabase/schema.sql`).

## Deploy: GitHub → Netlify

The live site (https://burjalaali.com) is hosted on Netlify and deploys automatically from the `main` branch.

1. In Netlify: **Add new project → Import an existing project** and pick this repository. Build settings come from `netlify.toml` (`npm run build`, publish `dist`).
2. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` under **Project configuration → Environment variables**.
3. Add the domains `burjalaali.com` and `www.burjalaali.com` under **Domain management**.

## Connect Supabase

1. Create a Supabase project.
2. In the **SQL Editor**, run `supabase/schema.sql`, then `supabase/seed.sql`.
3. **Authentication → Users → Add user** with `info@burjalaali.com` (the schema registers that email as the first super admin; change it in the SQL if needed).
4. Copy the project URL and anon key into `.env` (local) and into Netlify's environment variables.
5. To add more admins, the super admin adds their email and role in the dashboard (**إدارة المسؤولين**), then invites the same email from **Authentication → Users → Invite**.

RFQ submissions are also stored in `quote_requests` when Supabase is connected (readable by admins only).

### Updating an existing Supabase database

`supabase/schema.sql` is idempotent: running it again on a database created with the first version adds the new tables (certificates, maintenance_plans, team_members, gallery_items, accreditations), the `site-images` storage bucket and their policies, without touching existing rows. Then run `supabase/seed.sql`; rows that already exist are kept.

## Open decisions for the owner

1. **Domain**: SEO, canonical link and sitemap point to `burjalaali.com`, but the company's older site is `borjalaali.com` (with an "o"). Confirm which domain the company owns before deploying.
2. **Demo admin accounts** (`Super@2025` / `Editor@2025`) only exist in demo mode. The live site must run with the Supabase keys set, otherwise anyone could log in with them.
3. **Certificate prices** (150 / from 350 / 400 SAR) come from the v3 prototype and still need the business's final confirmation. Edit them in Admin → الشهادات والتقارير.
4. **Gallery photos** are real work photos from the company profile; replace them with higher-resolution ones from Admin → أعمالنا whenever available.
5. **"UL" mentions**: removed from the services subtitle as requested. It still appears in the compliance chips (`COMPLIANCE` in `companyData.js`), the kitchen-suppression service ("UL 300") and the why-us item "تقنيات حديثة" ("UL / FM"). Remove them too only if the owner confirms.
6. **Address spelling**: confirmed by the owner as «مركز سوليدير» (Solidere Center) and used everywhere.
7. A bilingual Arabic/English toggle was not requested and is not included.

## Single-file preview

```bash
npm run build:preview
```

Writes `preview/burj-al-aali-preview.html`: one self-contained page (JS, CSS and all images embedded, always demo mode) you can open directly or share as a preview.
