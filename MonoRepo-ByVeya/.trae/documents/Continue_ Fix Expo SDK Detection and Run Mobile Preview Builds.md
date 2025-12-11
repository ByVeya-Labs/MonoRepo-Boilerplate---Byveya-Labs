## Summary

* Resolve the Expo SDK detection error by installing dependencies with npm inside `apps/mobile` and ensuring `expo@^54` is present.

* Link the app to your Expo/EAS account (`kunda-house`) and run Android/iOS preview builds via npm scripts, keeping the web server running.

## Steps (Run in a New Terminal)

1. `cd /Users/landry/Documents/Dev-Projects/MonoRepo-ByVeya/apps/mobile`
2. `npm install`
3. If needed: `npm install expo@^54 --save`
4. Verify: `npx expo doctor`
5. Login & link:

   * `npx eas-cli@latest login`

   * `npx eas-cli@latest init` (select `kunda-house`)
6. Build previews:

   * `npm run build:android:preview`

   * `npm run build:ios:preview`
7. Optional OTA: `npm run update:preview`

## Environment

* Set before building:

  * `EXPO_PUBLIC_SUPABASE_URL`, `EXPO_PUBLIC_SUPABASE_ANON_KEY`

  * optional `EXPO_PUBLIC_UPDATES_URL`

## Deliverables

* EAS distribution links for Android/iOS preview builds

* Updated `docs/BUILD_METADATA.json` (run `node scripts/record-build.mjs`)

* Tester guide at `docs/TESTER_INSTRUCTIONS.md` (already present)

## Notes

* Working directory confirmed: `/Users/landry/Documents/Dev-Projects/MonoRepo-ByVeya`

* Mixing `pnpm` (monorepo) and `npm` (mobile) is acceptable; use npm for mobile builds per your request.

* I will execute these steps and return links and verification details once approved.

