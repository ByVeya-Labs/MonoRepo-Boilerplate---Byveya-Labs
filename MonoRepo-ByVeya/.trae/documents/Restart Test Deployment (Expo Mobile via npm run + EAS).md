## Objectives
- Restart the mobile test deployment from a clean sequence, using npm run commands and EAS.
- Ensure configuration, builds (Android/iOS), distribution links, and verification materials are prepared.

## Working Directory & Terminals
- Directory: `/Users/landry/Documents/Dev-Projects/MonoRepo-ByVeya`
- Use an idle terminal to avoid stopping the running web dev server.

## Pre-flight Checks
- Confirm mobile environment variables are set:
  - `EXPO_PUBLIC_SUPABASE_URL`, `EXPO_PUBLIC_SUPABASE_ANON_KEY`, optional `EXPO_PUBLIC_UPDATES_URL`
- Confirm backend:
  - Supabase schema applied (`packages/supabase/sql/0001_chat_schema.sql`)
  - Realtime publications enabled; RLS policies active; test accounts available
- Server-only envs (if web endpoints are used by mobile): `OPENROUTER_API_KEY`, `POSTHOG_API_KEY`, `ZOHO_DESK_TOKEN`, `ZOHO_DESK_ORG_ID`

## Commands (run in order)
1. `node scripts/record-build.mjs`
2. `cd apps/mobile`
3. `npx eas-cli@latest init`
   - Select the correct Expo account (e.g. `kunda-house`) when prompted
   - Link project and configure credentials as required
4. `npm run build:android:preview`
5. `npm run build:ios:preview`
6. (Optional) OTA update for preview: `npm run update:preview`

## Distribution & Tester Access
- Android: share EAS build link or sideload the `.apk`
- iOS: share EAS internal distribution link or TestFlight invite
- Provide `docs/TESTER_INSTRUCTIONS.md` to testers (British English)

## Logging & Error Reporting
- iOS: capture logs in Xcode Devices & Simulators
- Android: use `adb logcat` (filter by app tag)
- Record any crashes or exceptions; optionally send analytics events via server proxy

## Build Metadata
- `docs/BUILD_METADATA.json` contains:
  - `version` from `apps/mobile/app.config.ts`
  - `timestamp` (UTC) and `commit` hash
  - `knownIssues` updated after initial test run

## Validation Checklist
- Navigation via Expo Router
- Supabase connectivity and realtime events
- Message sending, typing indicators, and status ticks
- Group creation and member management
- No startup or background/foreground crashes

## Outcome
- Android/iOS preview builds produced, distribution links shared
- Test cycle documentation and logging ready

## Next Step
- I will execute the commands above, select the EAS account when prompted, produce the builds, and share the links and verification materials.