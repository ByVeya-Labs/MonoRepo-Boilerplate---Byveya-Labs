## Goals
- Build and distribute the Expo mobile app for iOS and Android test devices
- Use npm run commands to drive EAS builds and distribution
- Verify backend services (Supabase, OpenRouter proxy, analytics) are configured
- Provide tester access instructions, logging/error capture, and build metadata

## Directory & Environment
- Working directory: `/Users/landry/Documents/Dev-Projects/MonoRepo-ByVeya`
- Mobile app path: `apps/mobile`
- Environment variables (set before build):
  - `EXPO_PUBLIC_SUPABASE_URL`, `EXPO_PUBLIC_SUPABASE_ANON_KEY`
  - `EXPO_PUBLIC_UPDATES_URL` (if using EAS Update)
  - Server-only: `OPENROUTER_API_KEY`, `POSTHOG_API_KEY` (`POSTHOG_HOST` optional), `ZOHO_DESK_TOKEN`, `ZOHO_DESK_ORG_ID`

## Backend Readiness
- Apply SQL: `packages/supabase/sql/0001_chat_schema.sql` to Supabase
- Enable Realtime publications (messages, message_status)
- Confirm RLS policies and create test accounts
- Ensure web proxy endpoints (AI and analytics) are reachable if used by mobile

## npm run Scripts to Add (apps/mobile/package.json)
- `build:android:preview`: `eas build --platform android --profile preview`
- `build:ios:preview`: `eas build --platform ios --profile preview`
- `update:preview`: `eas update --auto --branch preview`
- `submit:android`: `eas submit --platform android --profile production`
- `submit:ios`: `eas submit --platform ios --profile production`

## Build & Install Steps (after scripts added)
1. `cd apps/mobile`
2. `npm run build:android:preview` → wait for completion; copy EAS link (`.apk` if chosen) for testers
3. `npm run build:ios:preview` → wait for completion; share EAS internal distribution link or proceed with TestFlight via `npm run submit:ios`
4. (Optional) publish OTA fixes: `npm run update:preview`

## Tester Instructions
- Android: open EAS link on device and install; or sideload the `.apk`
- iOS: open the EAS link (internal distribution) or accept TestFlight invite
- Sign in with provided Supabase test accounts
- Verify flows:
  - Conversations list and navigation
  - Chat room: send/receive messages; typing indicator; status ticks
  - Group management: create group, add/remove members

## Logging & Error Reporting
- Device logs: iOS via Xcode Devices & Simulators; Android via `adb logcat`
- In-app: temporary banners/toasts for critical failures
- Server analytics: PostHog events via proxy; capture `error_*` events during testing

## Build Metadata (to record and share)
- Build version: from `app.config.ts` version
- Deployment timestamp: UTC at build time
- Commit hash: `git rev-parse HEAD`
- Known issues: list any functional gaps or warnings (e.g., environment not set, credentials pending)

## Validation Checklist
- Expo Router navigation stable
- Supabase auth and realtime subscriptions active
- Message status transitions (sent → delivered → read) observable
- Group operations reflected in participants and conversations
- No startup crashes; background/foreground stability

## Next Step
- I will add the npm run build/submit/update scripts to `apps/mobile/package.json`, verify envs, then run Android and iOS preview builds, generate distribution links, and produce the build metadata plus tester guide. 