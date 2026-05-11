# Agape Ethiopia ERP

A professional humanitarian ERP platform built for Agape Ethiopia, a disability support organization focused on wheelchair distribution, rehabilitation support, beneficiary tracking, and humanitarian assistance.

## Features

- Supabase-based authentication with role-based access control
- Beneficiary management with profile, distribution history, and documents
- Inventory management with stock movement, low stock alerts, and warehouse locations
- Internal staff chat and announcements
- Custom analytics dashboard with charts and activity feeds
- Notifications, settings, and secure file support
- Responsive, mobile-first design with Tailwind CSS and shadcn/ui patterns

## Technologies

- Next.js App Router
- TypeScript
- Tailwind CSS
- Supabase (Auth / Database / Realtime)
- shadcn/ui-inspired component system
- PostgreSQL schema for ERP entities

## Getting Started

1. Install dependencies

```bash
npm install
```

2. Create environment variables

Copy `.env.example` to `.env.local` and add your Supabase credentials.

3. Run the development server

```bash
npm run dev
```

4. Visit `http://localhost:3000`

## Environment Variables

Create a `.env.local` file with:

```env
NEXT_PUBLIC_SUPABASE_URL=<your-supabase-url>
NEXT_PUBLIC_SUPABASE_ANON_KEY=<your-supabase-anon-key>
SUPABASE_SERVICE_ROLE_KEY=<your-supabase-service-role-key>
```

## Supabase Schema

The `supabase/schema.sql` file includes tables for users, roles, beneficiaries, inventory, chat, notifications, appointments, donations, and audit logs.

## Production

Build for production:

```bash
npm run build
```

Deploy to Vercel with environment variables configured.
