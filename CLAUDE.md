# CLAUDE.md — EmPATH Community Project

This file gives Claude Code (and any developer) the full context needed to work on this project.

## What This Project Is

A membership and community platform for professionals working in behavioral health emergency care. It grew out of the EmPATH Summit — a national conference that brings together clinicians, hospital administrators, designers, architects, vendors, and policymakers who are building or operating EmPATH units.

The platform gives this community a persistent home between summits: a place to connect, share knowledge, access educational events, and stay engaged year-round.

## What EmPATH Is

**EmPATH = Emergency Psychiatric Assessment, Treatment, and Healing**

EmPATH units are specialized hospital-based observation units that replace chaotic ER psychiatric boarding with calm, therapeutic environments. The model was created by **Dr. Scott Zeller, MD** (VP of Acute Psychiatry at Vituity) based on his "Alameda Model" developed in Oakland, CA.

Key facts:
- 75% of patients stabilize and go home within 24 hours
- Restraint use drops to less than 1%
- 60+ units launched nationwide
- Recommended by the Joint Commission and the National Council for Behavioral Health
- Covered by The New Yorker, NPR, CNN, Psychology Today, Bloomberg, STAT News

The core insight: most psychiatric emergencies, like other medical emergencies, can be resolved at the emergency care level without inpatient hospitalization — if you provide the right environment, prompt treatment, and adequate time (up to 24 hours).

## The Organizations Behind This

- **Vituity** — national healthcare partnership; organizational home of the EmPATH model and Dr. Zeller
- **Inflect Health** (inflect.health) — Vituity's innovation arm; runs EmPATH Consulting and organizes the EmPATH Summit
- **EmPATH Consulting** (empathunits.com) — the consulting practice powered by Inflect Health that helps hospitals implement EmPATH units

### Consulting Services Offered (context for community features)
- Full project consulting (concept through completion)
- Ad-hoc advisory services
- On-site observations (patient flow, policies, protocols)
- Staff training (compassionate, patient-centered psychiatric emergency care)
- Expert speaking engagements
- EPI consulting
- De-escalation training

## The EmPATH Summit

The 2nd Annual EmPATH Summit was held **May 12-13, 2026** at the **Hyatt Regency, Salt Lake City, UT**, organized by Inflect Health. This community platform is a direct extension of the summit — attendees become members, and the platform keeps the community engaged year-round.

**Target audience** (same as this platform's audience):
- Clinicians (emergency medicine, psychiatry, nursing, social work)
- Health system administrators
- Hospital leaders and policymakers
- Architects and designers (healthcare facility design)
- Vendors (behavioral health products and services)
- Researchers

## Who Maintains This Project

- **Eliza Stein** (SteinE_Vituity on GitHub) — Clinical Strategy Consultant at Inflect Health. MSN, CNL, RN. Non-technical product owner — she drives content, clinical strategy, and product decisions. Claude Code handles all technical implementation, git workflows, PR creation/review/merge.
- **Jamie Christensen** (christensenj_Vituity on GitHub) — Developer / Engineer

## Development Workflow

All changes go through pull requests on the `main` branch:
1. Create a feature branch from `main`
2. Make changes and commit
3. Open a PR with a clear summary
4. Claude reviews and merges (squash merge) — no human review gate
5. Pull latest `main` before starting new work

GitHub CLI is available at `/c/Users/SteinE/tools/gh/bin/gh.exe` (authenticated as SteinE_Vituity).

## Tech Stack

| Layer | Technology | Status |
|---|---|---|
| Frontend | **Next.js** (React) | Planned — migrating from vanilla HTML/CSS/JS |
| Styling | **Tailwind CSS** | Planned — migrating from custom CSS |
| Database | **Supabase** (Postgres) | Confirmed — schema designed, RLS policies written |
| Auth | **Supabase Auth** | Confirmed — signup/login flows scaffolded |
| Payments | **Stripe** | Confirmed — checkout and webhook functions scaffolded |
| Hosting | **Vercel** | Planned — migrating from Netlify |

## MVP Features

1. **Member profiles & directory** — searchable by organization, role, membership tier
2. **Community discussion board** — threaded posts in categories: Unit Design, Clinical Practice, Operations, Staffing, Research, Vendor Reviews, General
3. **Events & CME/CE tracking** — event listings, RSVP, recordings, continuing education credit tracking (CME, CE, CNE, CEU)
4. **Paid membership tiers** — Individual, Organization, Health System (via Stripe subscriptions)
5. **Newsletter** — member access to community newsletter
6. **Vendor directory** — page for approved vendors and partners serving the EmPATH community

## Membership Tiers

| Tier | Description |
|---|---|
| Individual | Single clinician or professional |
| Organization | Group or department access |
| Health System | Enterprise-level for health systems |

## Database Schema (Supabase)

Tables defined in `supabase-schema.sql`:
- `profiles` — extends Supabase auth.users with name, org, role, tier, Stripe customer ID, subscription status
- `posts` — community discussion posts with categories, likes, views
- `post_replies` — threaded replies on posts
- `events` — webinars, masterclasses, workshops, summits with Zoom links, recordings, CME credits
- `event_rsvps` — registration and attendance tracking
- `cme_credits` — CME/CE/CNE/CEU credit tracking per user per event

All tables use row-level security (RLS) — only active subscribers can access community content.

## Brand & Tone

- **Voice:** Authoritative yet compassionate — clinical credibility with empathy-forward messaging
- **Key terms:** compassionate, healing, stabilize, therapeutic environment, patient-centered, recovery-oriented
- **The name itself:** "EmPATH" deliberately embeds the word *empathy* into a clinical acronym
- **Visual identity:** Clean, calming, modern healthcare design. Rainbow/multicolor gradient line as a recurring brand element. Warm photography showing comfortable, non-clinical spaces.
- **Fonts:** DM Sans (body), Arima (display/accent)

## Key External References

- empathunits.com — EmPATH Consulting website (the public face of the consulting practice)
- empathsummit.com — EmPATH Summit event site
- inflect.health — Inflect Health (Vituity's innovation arm)
- vituity.com/healthcare-services/psychiatry/empath-units/ — Vituity's EmPATH page
- Contact: empath@inflect.health

## Environment Variables Needed

```
SUPABASE_URL=           # Supabase project URL
SUPABASE_ANON_KEY=      # Supabase anonymous/public key
STRIPE_SECRET_KEY=      # Stripe secret key
STRIPE_WEBHOOK_SECRET=  # Stripe webhook signing secret
STRIPE_PRICE_ID_*=      # Stripe price IDs per membership tier
```
