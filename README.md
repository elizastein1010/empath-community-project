# EmPATH Community Project

The year-round membership platform for the EmPATH community — the national network of professionals transforming behavioral health emergency care.

## About EmPATH

**EmPATH (Emergency Psychiatric Assessment, Treatment, and Healing)** units are specialized hospital observation environments that replace chaotic ER psychiatric boarding with calm, therapeutic settings. Created by Dr. Scott Zeller at Vituity, the model has launched at 60+ hospitals nationwide — stabilizing 75% of patients within 24 hours and reducing restraint use to less than 1%.

This platform extends the [EmPATH Summit](https://empathsummit.com) into a persistent community: a place for clinicians, health system administrators, architects, designers, vendors, and policymakers to connect, learn, and collaborate between annual gatherings.

**Built by [Inflect Health](https://inflect.health)** (Vituity's innovation arm) and [EmPATH Consulting](https://empathunits.com).

## Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| Frontend | **Next.js** (React) | Server-rendered pages, dynamic dashboards, API routes |
| Styling | **Tailwind CSS** | Utility-first CSS, responsive design, consistent theming |
| Database | **Supabase** (Postgres) | Auth, row-level security, realtime subscriptions |
| Payments | **Stripe** | Membership subscriptions, checkout, webhooks |
| Hosting | **Vercel** | Deployment, serverless functions, edge network |

## MVP Features

- **Member profiles & directory** — searchable directory with organization, role, and membership tier
- **Community discussion board** — threaded posts by category (Unit Design, Clinical Practice, Operations, Staffing, Research, Vendor Reviews, General)
- **Events & CME/CE tracking** — event listings, RSVP, recordings, and continuing education credit tracking
- **Paid membership tiers** — Individual, Organization, and Health System subscriptions via Stripe
- **Newsletter** — member access to community newsletter
- **Vendor directory** — dedicated page for approved vendors and partners

## Membership Tiers

| Tier | Description |
|---|---|
| Individual | Single clinician or professional |
| Organization | Group or department access |
| Health System | Enterprise-level for health systems |

## Project Structure

> **Note:** The project is migrating from vanilla HTML/CSS/JS to Next.js. The current file structure will change as the migration progresses.

```
empath-community-project/
├── css/                  # Current styles (will migrate to Tailwind)
├── js/                   # Current client-side JS (will migrate to React components)
│   ├── auth.js           # Supabase auth flows
│   ├── community.js      # Discussion board logic
│   ├── dashboard.js      # Member dashboard
│   ├── events.js         # Events and RSVP
│   └── supabase-client.js
├── netlify/              # Serverless functions (will migrate to Next.js API routes)
│   └── functions/
│       ├── create-checkout-session.js
│       └── stripe-webhook.js
├── images/
├── supabase-schema.sql   # Database schema with RLS policies
├── .env.example          # Required environment variables
├── index.html            # Landing page
├── community.html        # Discussion board
├── events.html           # Events calendar
└── dashboard.html        # Member dashboard
```

## Environment Variables

Copy `.env.example` and fill in your keys:

```
SUPABASE_URL=           # Supabase project URL
SUPABASE_ANON_KEY=      # Supabase anonymous/public key
STRIPE_SECRET_KEY=      # Stripe secret key
STRIPE_WEBHOOK_SECRET=  # Stripe webhook signing secret
STRIPE_PRICE_ID_*=      # Stripe price IDs for each membership tier
```

## Getting Started

```bash
# Clone the repo
git clone https://github.com/SteinE_Vituity/empath-community-project.git
cd empath-community-project

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Run locally (current static site — Next.js dev server coming soon)
npx serve .
```

## Development Workflow

All changes go through pull requests on the `main` branch. See `CLAUDE.md` for full project context, brand guidelines, and detailed development instructions.

## Roadmap

- [ ] Migrate to Next.js + Tailwind CSS
- [ ] Set up Vercel deployment
- [ ] Connect Supabase project (auth, database)
- [ ] Implement Stripe subscriptions
- [ ] Build member directory
- [ ] Build community discussion board
- [ ] Build events + CME tracking
- [ ] Add newsletter integration
- [ ] Build vendor directory page
- [ ] Mobile-responsive polish

## Team

| Name | Role |
|---|---|
| Eliza Stein | Clinical Strategy Consultant, inflect.health |
| Jamie Christensen | Developer / Engineer |
