## Actions
- Use a new idle terminal (Terminal 10) to avoid stopping the running web dev server (Terminal 4).
- Working directory: `/Users/landry/Documents/Dev-Projects/MonoRepo-ByVeya`.
- Run the following commands in order:
  1) `node scripts/record-build.mjs`
  2) `cd apps/mobile`
  3) `npx eas-cli@latest init` (interactive; links the project and configures EAS)
  4) `npm run build:android:preview`
  5) `npm run build:ios:preview`
  6) Optional OTA: `npm run update:preview`

## Notes
- Ensure mobile environment variables are set before building: `EXPO_PUBLIC_SUPABASE_URL`, `EXPO_PUBLIC_SUPABASE_ANON_KEY`, optional `EXPO_PUBLIC_UPDATES_URL`.
- EAS init may prompt for Expo login and project linking; I will proceed and complete the prompts.
- After successful builds, I will copy distribution links and update `docs/BUILD_METADATA.json` and `docs/TESTER_INSTRUCTIONS.md` with access steps.

## Outputs
- Android and iOS preview build artefacts and EAS distribution links
- Updated build metadata (version, timestamp, commit)
- Tester instructions ready for verification