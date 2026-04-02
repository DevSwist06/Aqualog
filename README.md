# AquaLog

Offline-first aquarium care tracking built with Expo, React Native, and SQLite.

## What is included

- Three-tab app structure: Home, Calendar, Setup
- Local SQLite schema and first-launch migrations
- Deadline calculation for filter maintenance and water-change cycles
- Calendar dot aggregation for history, deadlines, and event ranges
- Local notification rescheduling hooks after maintenance mutations
- Shared design tokens and UI primitives aligned with `DESIGN.md`

## Run locally

1. Install dependencies with `npm install`
2. Start the app with `npm start`
3. Open in Expo Go or run a native build with `npm run ios` / `npm run android`

## Main files

- `App.tsx` bootstraps fonts, navigation, notifications, and app state
- `src/data` contains SQLite setup and repository methods
- `src/services` contains deadline, calendar, and notification logic
- `src/screens` contains the three primary user-facing screens
- `src/theme` and `src/ui` contain the editorial design system implementation
