## Overview

This repository provides a single codebase for mobile and web with shared UI, hooks, utilities, and types. All documentation uses British English.

### Prerequisites
- Node.js LTS
- pnpm

### Install
```
pnpm install
```

### Develop
```
pnpm dev
```

### Environment
- Web: set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- Mobile: set `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_ANON_KEY`
- Updates: set `EXPO_PUBLIC_UPDATES_URL` when enabling EAS Update
- AI: set server `OPENROUTER_API_KEY`
- Analytics: set server `POSTHOG_API_KEY`, optional `POSTHOG_HOST`; web tags `NEXT_PUBLIC_GTM_ID`, `NEXT_PUBLIC_FB_PIXEL_ID`, `NEXT_PUBLIC_GOOGLE_ADS_ID`
- Zoho Desk: set server `ZOHO_DESK_TOKEN`, `ZOHO_DESK_ORG_ID`
