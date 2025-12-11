# Mobile Integration Guide

- Configure `EXPO_PUBLIC_WEB_URL` to your web app base URL
- Use helpers in `apps/mobile/app/lib/payments.ts`
- For checkout, call server and open returned `url` with `Linking.openURL`
- For billing, call portal endpoint and open `url`
- Ensure app scheme is set if you need return deep links
