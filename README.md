# مؤسسة برج الأعالي للأمن والسلامة — Burj Al Aali For Security & Safety Est.

Corporate B2B website for **burjalaali.com**: React 18 + Vite + Tailwind CSS + lucide-react, with a built-in role-based admin dashboard and an optional Supabase backend.

- Arabic-first (`dir="rtl"`, Cairo font), light mode by default + dark mode toggle
- Sections: Hero · About/Vision · Services (specs modal + "طلب تسعيرة" per card) · Sectors · Filterable clients · RFQ form (WhatsApp / email) · Contact + Google Map · Footer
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
vercel.json                    SPA rewrite
.env.example                   VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY
supabase/schema.sql            Tables + RLS + role helpers + first super admin
supabase/seed.sql              Default content (generated: node scripts/generate-seed.mjs)
src/
  data/companyData.js          All default content: texts, services, sectors, clients, contact
  lib/supabase.js              Safe client init (null when env keys are missing)
  lib/permissions.js           RBAC matrix (single source of truth)
  lib/contact.js               tel / WhatsApp / Maps link helpers
  services/contentService.js   Async CRUD + auth; Supabase or local fallback
  context/SiteContext.jsx      Reactive store, theme, session, quote preselection
  components/brand/            SVG logo, WhatsApp icon
  components/layout/           Navbar, Footer, FloatingWhatsApp
  components/sections/         Hero, About, Services, Sectors, Clients, QuoteForm, Contact
  components/admin/            AdminPortal, AdminLogin, Texts/Services/Clients/Settings/Admins tabs
  components/ui/               Modal, SectionHeader, Icon registry
```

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

## Deploy: GitHub → Vercel (about 2 minutes)

1. Push this repository to GitHub.
2. In Vercel: **Add New → Project → Import** the repo. The Vite preset is detected (`npm run build`, output `dist`).
3. Optional: add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` under **Settings → Environment Variables**.
4. Deploy, then add the domains `burjalaali.com` and `www.burjalaali.com` under **Settings → Domains** and redirect `www` to the apex domain.

## Connect Supabase

1. Create a Supabase project.
2. In the **SQL Editor**, run `supabase/schema.sql`, then `supabase/seed.sql`.
3. **Authentication → Users → Add user** with `info@burjalaali.com` (the schema registers that email as the first super admin; change it in the SQL if needed).
4. Copy the project URL and anon key into `.env` (local) and into Vercel's environment variables.
5. To add more admins, the super admin adds their email and role in the dashboard (**إدارة المسؤولين**), then invites the same email from **Authentication → Users → Invite**.

RFQ submissions are also stored in `quote_requests` when Supabase is connected (readable by admins only).

## Single-file preview

```bash
npm run build:preview
```

Writes `dist-preview/index.html`, a self-contained page (all JS and CSS inlined) you can open directly or drop into any static preview.
