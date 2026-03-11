# ⚡ LaunchKit — Complete SaaS Boilerplate

> Ship your SaaS in days, not months. Everything you need, nothing you don't.

## 📁 Full Project Structure

```
launchkit/
├── prisma/
│   └── schema.prisma                    # DB: User, Subscription, Project, APIKey
│
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── login/
│   │   │   │   ├── layout.tsx           # Auth layout (centered, gradient bg)
│   │   │   │   └── page.tsx             # ✅ Login page (Google, GitHub, Email)
│   │   │   └── register/
│   │   │       ├── layout.tsx
│   │   │       └── page.tsx             # ✅ Register with password strength
│   │   │
│   │   ├── (dashboard)/
│   │   │   └── dashboard/
│   │   │       ├── layout.tsx           # ✅ Dashboard shell (sidebar + header)
│   │   │       ├── page.tsx             # ✅ Overview: StatCards + SVG chart + Activity
│   │   │       ├── projects/
│   │   │       │   └── page.tsx         # ✅ Projects grid + create modal
│   │   │       ├── api-keys/
│   │   │       │   └── page.tsx         # ✅ API key management + reveal + copy
│   │   │       ├── analytics/
│   │   │       │   └── page.tsx         # ✅ Hourly traffic + endpoints + geo
│   │   │       └── settings/
│   │   │           ├── page.tsx         # ✅ Profile, notifications, security
│   │   │           └── billing/
│   │   │               └── page.tsx     # ✅ Plans, usage, invoices, payment
│   │   │
│   │   ├── (marketing)/
│   │   │   └── pricing/
│   │   │       └── page.tsx             # ✅ Pricing page + FAQs + toggle annual
│   │   │
│   │   ├── api/
│   │   │   ├── auth/[...nextauth]/
│   │   │   │   └── route.ts             # NextAuth handler
│   │   │   ├── billing/
│   │   │   │   ├── checkout/route.ts    # Create Stripe checkout
│   │   │   │   └── portal/route.ts      # Open Stripe portal
│   │   │   ├── webhooks/stripe/
│   │   │   │   └── route.ts             # Stripe webhook handler
│   │   │   ├── projects/
│   │   │   │   └── route.ts             # GET + POST projects
│   │   │   └── api-keys/
│   │   │       └── route.ts             # GET + POST API keys
│   │   │
│   │   ├── layout.tsx                   # Root layout + ToastProvider
│   │   ├── globals.css                  # Global styles
│   │   └── page.tsx                     # → redirects to /dashboard
│   │
│   ├── components/
│   │   ├── ui/
│   │   │   ├── Button.tsx               # Emerald, ghost, outline, danger variants
│   │   │   ├── Card.tsx                 # Card + CardHeader + CardTitle
│   │   │   ├── Input.tsx                # Input with label, error, icon
│   │   │   ├── Badge.tsx                # emerald, amber, red, blue, purple
│   │   │   ├── Modal.tsx                # Animated modal with backdrop
│   │   │   └── Toast.tsx                # Toast notification system
│   │   │
│   │   ├── Sidebar.tsx                  # Collapsible glassmorphism sidebar
│   │   └── UpgradeBanner.tsx            # Emerald→Teal upgrade widget
│   │
│   └── lib/
│       ├── auth.ts                      # NextAuth options
│       ├── prisma.ts                    # Prisma singleton
│       ├── stripe.ts                    # Stripe helpers
│       └── utils.ts                     # cn, formatCurrency, generateApiKey...
│
├── .env.example
├── next.config.js
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## 🚀 Quick Start

```bash
# 1. Install deps
npm install

# 2. Set up env
cp .env.example .env.local
# Fill in DATABASE_URL, NEXTAUTH_SECRET, Stripe keys, OAuth credentials

# 3. Set up database
npm run db:generate
npm run db:push

# 4. Listen for Stripe webhooks locally
npm run stripe:listen

# 5. Start dev server
npm run dev
# → http://localhost:3000
```

## 📄 Pages Overview

| Route | Description |
|-------|-------------|
| `/dashboard` | Overview with stats, revenue chart, activity feed |
| `/dashboard/projects` | Project management with create/status |
| `/dashboard/api-keys` | API key generation, reveal, copy, revoke |
| `/dashboard/analytics` | Traffic, endpoints, geographic breakdown |
| `/dashboard/settings` | Profile, notifications, password, danger zone |
| `/dashboard/settings/billing` | Subscription, usage, invoices, plan picker |
| `/login` | Email + Google + GitHub auth |
| `/register` | Sign up with password strength meter |
| `/pricing` | Public pricing page with FAQ |

## 🎨 Design System

- **Background**: `#050508`
- **Cards**: `#0c0c12`  
- **Border**: `rgba(255,255,255,0.05)`
- **Accent**: Emerald `#10b981` → Teal `#14b8a6`
- **Font**: Inter, `font-black`, `tracking-tighter`

## 💳 Stripe Setup

1. Create products in Stripe dashboard
2. Copy Price IDs to `.env.local`
3. Run `stripe listen --forward-to localhost:3000/api/webhooks/stripe`
4. Webhooks handled: `checkout.session.completed`, `subscription.updated/deleted`

## 🔐 Auth Providers

Supports: **Google**, **GitHub**, **Email/Password** via NextAuth.js  
Sessions: JWT strategy · User data: PostgreSQL via Prisma
