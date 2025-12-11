## Issue
- Error: "Cannot determine which native SDK version your project uses because the module `expo` is not installed" when building/initialising.
- Cause: `apps/mobile` does not currently have a valid `expo` install accessible (previously mixed package managers led to dependencies being moved to `.ignored`).

## Resolution Steps
- Directory: `/Users/landry/Documents/Dev-Projects/MonoRepo-ByVeya`
- Use npm in `apps/mobile` to satisfy EAS requirements (per your preference for `npm run`).

### 1) Ensure dependencies installed with npm (apps/mobile)
- Commands:
  - `cd apps/mobile`
  - `npm install` (creates a local `node_modules` with `expo`, `expo-router`, `react`, `react-native`)
  - If `expo` is missing from `dependencies`, add it: `npm install expo@^54 --save`
- Verify:
  - `npx expo doctor` (checks SDK and config; no blocking errors should remain)

### 2) EAS project linking
- Command: `npx eas-cli@latest login` then `npx eas-cli@latest init`
- Select account: `kunda-house` when prompted; link project; configure credentials.

### 3) Environment variables
- Mobile runtime:
  - `EXPO_PUBLIC_SUPABASE_URL`, `EXPO_PUBLIC_SUPABASE_ANON_KEY`
  - Optional: `EXPO_PUBLIC_UPDATES_URL` for EAS Update
- Backend readiness: Supabase SQL applied (`packages/supabase/sql/0001_chat_schema.sql`), publications enabled, test accounts created.

### 4) Build commands (npm run)
- Android preview: `npm run build:android:preview`
- iOS preview: `npm run build:ios:preview`
- Optional OTA: `npm run update:preview`

### 5) Distribution & Testing
- Share EAS links to testers (Android link or `.apk`, iOS internal link or TestFlight invite).
- Provide `docs/TESTER_INSTRUCTIONS.md`.

### 6) Logging & Metadata
- Logs: iOS via Xcode Devices & Simulators; Android via `adb logcat`.
- Metadata: `node scripts/record-build.mjs` updates `docs/BUILD_METADATA.json` (version, timestamp, commit, known issues).

## Notes
- Mixing pnpm and npm is acceptable here if `apps/mobile` has its own `node_modules` for EAS; keep using `npm run` for builds as requested.
- If further dependency conflicts arise, remove `apps/mobile/node_modules` and re-run `npm install`.

## Outcome
- Expo SDK detected; EAS initialised; preview builds produced; distribution links ready; testers can verify chat, statuses, and group management flows with logging in place.