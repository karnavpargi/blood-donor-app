# AGENTS.md

## Framework & Tooling

- **Expo v54.0.0**: Read exact versioned docs at https://docs.expo.dev/versions/v54.0.0/ before writing code.
- **Backend**: Supabase (Auth, Database, Edge Functions).
- **Notifications**: Expo Push API.
- **Documentation**: MUST use **Context7** to check the latest documentation for any library or framework before starting work.
- **Workflows**: MUST use **Superpowers** skills for all task phases (brainstorming, planning, etc.).
- **Debugging**: ALWAYS use **Reactotron** for debugging the app and code without fail.
- **Context**: MUST use **Graphify** tool to visualize codebase and save tokens.
- **UI/UX Skills**: MUST use **ui-ux-pro-max** skills always when working with UI/UX.

## Critical Constraints

- **Auth**: Use **Email OTP** only (Supabase built-in) to maintain zero cost.
- **Communication**: **No in-app chat**. Use the "Hand-off" approach: reveal contact info after requester selects a donor and provide a WhatsApp link.
- **Matching**: Hybrid filtering (City/Area + Blood Type Compatibility) implemented via **Supabase Edge Functions**.
- **Completion**: Donation is marked `completed` only after **both** donor and requester confirm.

## Architecture Patterns

- **Service Layer**: All Supabase API calls must be wrapped in services within `src/services/` (e.g., `AuthService.ts`, `RequestService.ts`). Do not call `supabase.from()` directly in components.
- **Theme**: Use the design system defined in `src/theme/`.

## Developer Commands

- `pnpm run start` - Start Expo dev server
- `pnpm run android` - Run on Android
- `pnpm run ios` - Run on iOS
- `pnpm run web` - Run on web
