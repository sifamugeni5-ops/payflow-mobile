# Payflow mobile frontend

A React Native + Expo starter based on the uploaded Payflow UI reference.

## Run it
1. Install Node.js (LTS).
2. Open this folder in VS Code.
3. Run `npm install`.
4. Run `npx expo start`.
5. Scan the QR code with Expo Go, or press `a` for Android emulator.

## Included screens
Home, Schedule, Create Payment, Activity, Profile, Payment Review, Payment Scheduled, Payment Details.

## Important
This is a frontend prototype with local in-memory sample data. It does not move real money and does not yet connect to a backend or payment provider. Connect API calls in `App.js` and move all payment execution, authorization checks, secrets, scheduling and retries to a secure backend.
