<p align="center">
  <img src="assets/icon.png" alt="LifeConnect Logo" width="120" height="120" />
</p>

<h1 align="center">LifeConnect — Blood Donor App</h1>

<p align="center">
  <strong>Connecting blood donors with those in need, in real-time.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-1.0.0-blue" alt="Version" />
  <img src="https://img.shields.io/badge/expo-v54.0.0-000020?logo=expo" alt="Expo" />
  <img src="https://img.shields.io/badge/react_native-0.85.3-61DAFB?logo=react" alt="React Native" />
  <img src="https://img.shields.io/badge/supabase-BaaS-3ECF8E?logo=supabase" alt="Supabase" />
  <img src="https://img.shields.io/badge/typescript-6.0-3178C6?logo=typescript" alt="TypeScript" />
  <img src="https://img.shields.io/badge/license-MIT-green" alt="License" />
  <img src="https://img.shields.io/badge/platform-iOS%20%7C%20Android%20%7C%20Web-lightgrey" alt="Platform" />
</p>

---

## 📋 Table of Contents

- [Project Overview](#-project-overview)
- [Screenshots / Demo](#-screenshots--demo)
- [Technology Stack](#-technology-stack)
- [System Architecture](#-system-architecture)
- [Folder Structure](#-folder-structure)
- [Installation](#-installation)
- [Environment Variables](#-environment-variables)
- [Configuration](#-configuration)
- [Running the Project](#-running-the-project)
- [Build Process](#-build-process)
- [Deployment Guide](#-deployment-guide)
- [API Documentation](#-api-documentation)
- [Authentication & Authorization](#-authentication--authorization)
- [Database](#-database)
- [Project Architecture](#-project-architecture)
- [Core Business Logic](#-core-business-logic)
- [Codebase Walkthrough](#-codebase-walkthrough)
- [Logging & Debugging](#-logging--debugging)
- [Error Handling](#-error-handling)
- [Performance Considerations](#-performance-considerations)
- [Security](#-security)
- [Testing](#-testing)
- [Linting & Formatting](#-linting--formatting)
- [Troubleshooting](#-troubleshooting)
- [FAQ](#-faq)
- [Known Limitations](#-known-limitations)
- [Roadmap](#-roadmap)
- [Contributing Guide](#-contributing-guide)
- [Versioning Strategy](#-versioning-strategy)
- [License](#-license)
- [Credits & Acknowledgements](#-credits--acknowledgements)

---

## 🩸 Project Overview

**LifeConnect** is a cross-platform mobile application that connects blood donors with recipients in real-time. Built with Expo and React Native, it leverages Supabase for zero-cost authentication, database, and serverless functions.

### Problem Statement

India faces a chronic blood shortage — over 12 million units are needed annually, yet supply consistently falls short. Existing solutions rely on outdated blood bank directories or social media posts that are slow and unreliable during emergencies.

### Solution

LifeConnect provides **instant, location-aware matching** between blood donors and recipients with urgency-based prioritization. A privacy-first "Hand-off" communication model ensures safety without requiring in-app messaging infrastructure.

### Key Features

| Feature | Description |
|---------|-------------|
| 🔐 Email OTP Auth | Zero-cost authentication via Supabase built-in OTP |
| 🩸 Smart Matching | Hybrid filtering by City/Area + Blood Type compatibility |
| ⚡ Urgency Levels | Critical (6h), Urgent (24h), Normal (7 days) prioritization |
| 🤝 Pledge System | Donors pledge to help; requesters select from available donors |
| 📱 WhatsApp Hand-off | Contact info revealed only after donor selection |
| ✅ Dual Confirmation | Both parties must confirm donation completion |
| 🛡️ DPDP Compliant | Right to deletion, consent management, data minimization |
| 🔔 Push Notifications | Real-time alerts to nearby compatible donors |
| ♿ Accessible | WCAG 2.1 AA compliant UI components |

---

## 📸 Screenshots / Demo

> Screenshots and demo videos will be added after the first public release.

| Screen | Description |
|--------|-------------|
| Login | Email-based OTP sign-in with community stats |
| Home Feed | Filterable list of blood requests with urgency badges |
| Create Request | Multi-step form with blood type, location, and urgency |
| Pledge View | Track your pledges and their statuses |
| Profile | View stats, eligibility, and manage settings |
| Hand-off | WhatsApp contact reveal after donor selection |

**Live Demo:** Not Determined  
**Demo Video:** Not Determined

---

## 🛠 Technology Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| **Language** | TypeScript | 6.0 (strict mode) |
| **Runtime** | React | 19.2.6 |
| **Mobile Framework** | React Native | 0.85.3 |
| **Platform SDK** | Expo | 54.0.0 (next) |
| **Navigation** | React Navigation | 7.x (native-stack + bottom-tabs) |
| **Backend (BaaS)** | Supabase | 2.48+ |
| **Authentication** | Supabase Auth (Email OTP) | — |
| **Database** | PostgreSQL (via Supabase) | — |
| **Serverless** | Supabase Edge Functions (Deno) | — |
| **Push Notifications** | Expo Push API | — |
| **Local Storage** | AsyncStorage | 3.0.2 |
| **Debugging** | Reactotron | 5.1.0 |
| **Web Support** | react-native-web | 0.21.2 |
| **Package Manager** | pnpm | — |

---

## 🏗 System Architecture

### High-Level Architecture

```mermaid
graph TB
    subgraph Client["📱 Client (Expo / React Native)"]
        UI[UI Layer<br/>Screens & Components]
        SVC[Service Layer<br/>AuthService, RequestService,<br/>PledgeService, UserService]
        CTX[Context Layer<br/>AuthContext]
        NAV[Navigation<br/>React Navigation v7]
    end

    subgraph Supabase["☁️ Supabase (Backend)"]
        AUTH[Auth<br/>Email OTP]
        DB[(PostgreSQL<br/>Database)]
        EF[Edge Functions<br/>Matching Engine]
        RT[Realtime<br/>Subscriptions]
        WH[Database Webhooks]
    end

    subgraph External["🌐 External"]
        EXPO_PUSH[Expo Push API]
        WA[WhatsApp<br/>Deep Link]
    end

    UI --> SVC
    UI --> CTX
    UI --> NAV
    SVC --> AUTH
    SVC --> DB
    CTX --> AUTH
    WH --> EF
    EF --> DB
    EF --> EXPO_PUSH
    EXPO_PUSH --> Client
    UI --> WA
```

### Request Flow Sequence Diagram

```mermaid
sequenceDiagram
    participant R as Requester
    participant App as LifeConnect App
    participant SB as Supabase DB
    participant EF as Edge Function
    participant PN as Expo Push API
    participant D as Donor

    R->>App: Create Blood Request
    App->>SB: INSERT blood_requests
    SB->>EF: Database Webhook (new request)
    EF->>SB: Query matching donors (city + blood_type)
    EF->>PN: Send push to matched donors
    PN->>D: "New request matching your profile!"
    D->>App: View Request & Pledge
    App->>SB: INSERT pledge (status: pledged)
    R->>App: Select Donor
    App->>SB: UPDATE pledge (status: selected)
    Note over R,D: 🤝 Hand-off: Contact info revealed
    R->>App: Open WhatsApp link
    D->>App: Confirm Donation
    R->>App: Confirm Donation
    App->>SB: UPDATE pledge (status: completed)
    App->>SB: UPDATE user (next_eligible_date + 3 months)
```

### Data Flow Diagram

```mermaid
flowchart LR
    subgraph Input
        A[User Action]
    end

    subgraph ServiceLayer["Service Layer"]
        B[AuthService]
        C[RequestService]
        D[PledgeService]
        E[UserService]
    end

    subgraph Backend["Supabase"]
        F[(PostgreSQL)]
        G[Auth]
        H[Edge Functions]
    end

    A --> B & C & D & E
    B --> G
    C --> F
    D --> F
    E --> F
    F -->|Webhook| H
    H -->|Push| A
```

---

## 📁 Folder Structure

```
blood-donor-app/
├── App.tsx                     # App entry point (AuthProvider + AppNavigator)
├── app.json                    # Expo configuration
├── package.json                # Dependencies and scripts
├── tsconfig.json               # TypeScript configuration (strict mode)
├── .env.example                # Environment variable template
├── assets/                     # App icons, splash screen, favicon
│   ├── adaptive-icon.png
│   ├── favicon.png
│   ├── icon.png
│   └── splash-icon.png
├── docs/                       # Project documentation
│   ├── COMPLIANCE.md           # DPDP, PHI, WCAG compliance documentation
│   ├── REQUIREMENTS.md         # Feature requirements and specifications
│   └── superpowers/specs/      # Detailed design specifications
└── src/                        # Source code
    ├── components/             # Shared/reusable UI components
    │   └── ConsentCheckbox.tsx # GDPR/DPDP consent component
    ├── config/                 # App-level configuration
    │   └── reactotron.ts      # Reactotron debugging setup
    ├── contexts/               # React Context providers
    │   └── AuthContext.tsx     # Authentication state management
    ├── navigation/             # Navigation configuration
    │   ├── AppNavigator.tsx    # Root navigator (Auth + Main stacks)
    │   └── types.ts           # Navigation type definitions
    ├── screens/                # Feature screens
    │   ├── auth/              # Authentication flow
    │   │   ├── LoginScreen.tsx
    │   │   ├── OTPScreen.tsx
    │   │   └── CompleteProfileScreen.tsx
    │   ├── home/              # Main feed & pledges
    │   │   ├── HomeScreen.tsx
    │   │   ├── MyPledgesScreen.tsx
    │   │   ├── RequestCard.tsx
    │   │   └── PledgeCard.tsx
    │   ├── profile/           # User profile management
    │   │   └── ProfileScreen.tsx
    │   ├── requests/          # Blood request management
    │   │   ├── CreateRequestScreen.tsx
    │   │   └── RequestDetail.tsx
    │   └── settings/          # App settings
    │       └── DeleteDataScreen.tsx
    ├── services/               # Business logic & API layer
    │   ├── AuthService.ts     # Authentication operations
    │   ├── RequestService.ts  # Blood request CRUD
    │   ├── PledgeService.ts   # Pledge lifecycle management
    │   └── UserService.ts     # User profile operations
    ├── supabase/               # Supabase client configuration
    │   └── client.ts          # Initialized Supabase client
    ├── theme/                  # Design system tokens
    │   ├── index.ts           # Barrel export
    │   ├── colors.ts          # Color palette
    │   ├── typography.ts      # Font styles (Figtree + Noto Sans)
    │   └── spacing.ts         # Spacing scale (xs–xxl)
    ├── types/                  # TypeScript type definitions
    │   └── index.ts           # User, BloodRequest, Pledge, etc.
    └── utils/                  # Utility functions
        └── validation.ts      # Input validation & sanitization
```

---

## 🚀 Installation

### Prerequisites

| Requirement | Minimum Version | Notes |
|-------------|----------------|-------|
| Node.js | 18+ | LTS recommended |
| pnpm | 8+ | Package manager |
| Expo CLI | Latest | `npx expo` |
| Supabase Account | — | Free tier sufficient |
| iOS Simulator | Xcode 15+ | macOS only |
| Android Emulator | Android Studio | Or physical device |

### Setup

```bash
# 1. Clone the repository
git clone https://github.com/your-org/blood-donor-app.git
cd blood-donor-app

# 2. Install dependencies
pnpm install

# 3. Copy environment variables
cp .env.example .env

# 4. Configure your Supabase credentials in .env
# (See Environment Variables section below)

# 5. Start the development server
pnpm run start
```

---

## 🔑 Environment Variables

| Variable | Description | Required | Default | Example |
|----------|-------------|----------|---------|---------|
| `EXPO_PUBLIC_SUPABASE_URL` | Your Supabase project URL | ✅ | `https://your-project.supabase.co` | `https://abcdef.supabase.co` |
| `EXPO_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous/public API key | ✅ | `your-anon-key` | `eyJhbGciOiJIUzI1NiIs...` |

> **Note:** Variables prefixed with `EXPO_PUBLIC_` are exposed to the client bundle. Never place service-role keys here.

Create a `.env` file in the project root:

```env
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

---

## ⚙️ Configuration

### Supabase Client (`src/supabase/client.ts`)

The Supabase client is configured with:
- **AsyncStorage** for persistent session storage on mobile
- **Auto-refresh tokens** enabled
- **Persist session** across app restarts
- **Detect session in URL** disabled (not applicable for mobile)

### Reactotron (`src/config/reactotron.ts`)

Debugging via Reactotron is pre-configured for:
- Network request logging
- State change tracking
- Custom error logging
- Connects to `localhost:9090` in development mode only

### Expo (`app.json`)

- **New Architecture** enabled (`newArchEnabled: true`)
- **Orientation** locked to portrait
- **iOS** supports tablet
- **Android** edge-to-edge enabled, predictive back gesture disabled
- **Web** configured with favicon

---

## ▶️ Running the Project

### Development

```bash
# Start Expo development server (opens Metro bundler)
pnpm run start

# Run on iOS Simulator
pnpm run ios

# Run on Android Emulator
pnpm run android

# Run on Web browser
pnpm run web
```

### Using Expo Go

1. Install **Expo Go** on your physical device
2. Run `pnpm run start`
3. Scan the QR code displayed in the terminal

### Docker

> Not Determined — This project does not currently include Docker configuration.

---

## 📦 Build Process

### Development Build

```bash
# Create a development build for iOS
npx expo run:ios

# Create a development build for Android
npx expo run:android
```

### Production Build (EAS)

```bash
# Install EAS CLI
pnpm install -g eas-cli

# Configure EAS (first time only)
eas build:configure

# Build for iOS
eas build --platform ios --profile production

# Build for Android
eas build --platform android --profile production
```

### Web Export

```bash
npx expo export --platform web
```

The exported static files will be placed in the `dist/` directory.

---

## 🌐 Deployment Guide

### Mobile (EAS Build + Submit)

```bash
# Submit to App Store
eas submit --platform ios

# Submit to Google Play
eas submit --platform android
```

### Web Deployment

The web export (`dist/`) can be deployed to any static hosting:
- **Vercel**: `vercel deploy dist/`
- **Netlify**: Drag & drop `dist/` folder
- **AWS S3 + CloudFront**: Upload `dist/` to S3 bucket

### Supabase Backend

1. Create a project at [supabase.com](https://supabase.com)
2. Run database migrations (see [Database](#-database) section)
3. Deploy Edge Functions:
   ```bash
   supabase functions deploy matching-engine
   ```
4. Configure database webhooks for the `blood_requests` table

### Staging vs Production

> Not Determined — No separate staging/production environment configurations found in the codebase. Recommend creating `eas.json` with distinct build profiles.

---

## 📡 API Documentation

All API interactions are handled through Supabase client SDK. The service layer abstracts these into clean interfaces.

### AuthService

| Method | Parameters | Returns | Description |
|--------|-----------|---------|-------------|
| `signInWithEmail(email)` | `email: string` | `void` | Sends OTP to user's email |
| `verifyOTP(email, token)` | `email: string, token: string` | `{ session, user }` | Verifies OTP and creates session |
| `signOut()` | — | `void` | Signs out current user |
| `getSession()` | — | `{ session }` | Retrieves current active session |
| `onAuthStateChange(callback)` | `callback: Function` | `Subscription` | Subscribes to auth state changes |

### RequestService

| Method | Parameters | Returns | Description |
|--------|-----------|---------|-------------|
| `fetchRequests(filters)` | `FetchRequestsFilters` | `BloodRequest[]` | Fetch filtered blood requests |
| `createRequest(data)` | Request data (excl. id/created_at) | `BloodRequest` | Create a new blood request |
| `updateRequestStatus(id, status)` | `id: string, status: RequestStatus` | `void` | Update request status |

**FetchRequestsFilters:**
```typescript
{
  blood_type_needed?: string;  // e.g., "B+"
  city?: string;               // e.g., "Mumbai"
  area?: string;               // e.g., "Andheri East"
  urgency?: string;            // "critical" | "urgent" | "normal"
  status?: RequestStatus;      // "open" | "pledged" | "in_progress" | "completed" | "expired"
}
```

### PledgeService

| Method | Parameters | Returns | Description |
|--------|-----------|---------|-------------|
| `createPledge(requestId)` | `requestId: string` | `Pledge` | Donor pledges to a request |
| `fetchMyPledges()` | — | `Pledge[]` | Get all pledges for current user |
| `selectDonor(requestId, donorId)` | `requestId, donorId` | `Pledge` | Requester selects a donor |
| `confirmPledge(pledgeId, role)` | `pledgeId, role: 'requester'|'donor'` | `Pledge` | Confirm donation completion |

### UserService

| Method | Parameters | Returns | Description |
|--------|-----------|---------|-------------|
| `fetchProfile()` | — | `User` | Get current user's profile |
| `updateProfile(data)` | `Partial<User>` | `void` | Update profile fields |
| `updateAvailability(status)` | `status: boolean` | `void` | Toggle donor availability |

---

## 🔐 Authentication & Authorization

### Flow

```mermaid
sequenceDiagram
    participant U as User
    participant App as App
    participant SA as Supabase Auth

    U->>App: Enter email
    App->>SA: signInWithOtp({ email })
    SA-->>U: Email with 6-digit OTP
    U->>App: Enter OTP
    App->>SA: verifyOtp({ email, token, type: 'email' })
    SA-->>App: Session + JWT
    App->>App: Store session in AsyncStorage
    App->>App: Navigate to CompleteProfile or Main
```

### Key Decisions

| Decision | Rationale |
|----------|-----------|
| Email OTP only | Zero cost — no SMS provider needed |
| No password | Reduces friction and eliminates password management |
| AsyncStorage persistence | Session survives app restarts |
| Auto-refresh tokens | Seamless long-lived sessions |
| No Aadhaar (Phase 1) | Regulatory complexity deferred to Phase 3 |

### Session Management

- Sessions are managed via `AuthContext` which wraps the entire app
- `onAuthStateChange` listener keeps state in sync
- Protected routes use the `requireAuth` HOC pattern
- Sign-out clears both Supabase session and local state

### Row-Level Security (RLS)

Supabase RLS policies should enforce:
- Users can only read/update their own profile
- Requests are publicly readable but only created/updated by the owner
- Pledges are readable by the donor AND the request owner
- Contact info is only visible after pledge status = `selected`

---

## 🗄 Database

### Schema Overview

```mermaid
erDiagram
    users {
        uuid id PK
        text phone
        text name
        text blood_type
        text city
        text area
        text role
        boolean is_verified
        text photo_url
        date last_donation_date
        date next_eligible_date
        integer lives_saved_count
        integer donation_streak
        boolean is_available
        text expo_push_token
        timestamp created_at
    }

    blood_requests {
        uuid id PK
        uuid user_id FK
        text blood_type_needed
        text city
        text area
        text urgency
        text time_window
        text status
        text hospital_name
        text contact_preference
        timestamp created_at
        timestamp completed_at
    }

    pledges {
        uuid id PK
        uuid request_id FK
        uuid donor_id FK
        text status
        timestamp pledged_at
        timestamp selected_at
        timestamp completed_at
        boolean requester_confirmed
        boolean donor_confirmed
    }

    users ||--o{ blood_requests : creates
    users ||--o{ pledges : "pledges as donor"
    blood_requests ||--o{ pledges : receives
```

### Tables

<details>
<summary><strong>users</strong></summary>

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | `uuid` | PK, default `gen_random_uuid()` | User identifier (matches Supabase Auth UID) |
| `phone` | `text` | — | Phone number (Indian format) |
| `name` | `text` | NOT NULL | Display name |
| `blood_type` | `text` | — | One of: A+, A-, B+, B-, AB+, AB-, O+, O- |
| `city` | `text` | NOT NULL | User's city |
| `area` | `text` | NOT NULL | Neighborhood/area |
| `role` | `text` | NOT NULL | `donor`, `requester`, or `hospital` |
| `is_verified` | `boolean` | default `false` | Email verification status |
| `photo_url` | `text` | — | Profile photo URL |
| `last_donation_date` | `date` | — | Date of last donation |
| `next_eligible_date` | `date` | — | Earliest next donation date |
| `lives_saved_count` | `integer` | default `0` | Completed donations count |
| `donation_streak` | `integer` | default `0` | Consecutive donation streak |
| `is_available` | `boolean` | default `true` | Donor availability toggle |
| `expo_push_token` | `text` | — | Device push notification token |
| `created_at` | `timestamp` | default `now()` | Account creation time |

</details>

<details>
<summary><strong>blood_requests</strong></summary>

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | `uuid` | PK | Request identifier |
| `user_id` | `uuid` | FK → users.id | Requester |
| `blood_type_needed` | `text` | NOT NULL | Required blood type |
| `city` | `text` | NOT NULL | Request location (city) |
| `area` | `text` | NOT NULL | Request location (area) |
| `urgency` | `text` | NOT NULL | `critical`, `urgent`, or `normal` |
| `time_window` | `text` | — | Human-readable time window |
| `status` | `text` | NOT NULL | `open`, `pledged`, `in_progress`, `completed`, `expired` |
| `hospital_name` | `text` | — | Optional hospital name |
| `contact_preference` | `text` | — | `call`, `chat`, or `both` |
| `created_at` | `timestamp` | default `now()` | Request creation time |
| `completed_at` | `timestamp` | — | When request was fulfilled |

</details>

<details>
<summary><strong>pledges</strong></summary>

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | `uuid` | PK | Pledge identifier |
| `request_id` | `uuid` | FK → blood_requests.id | Associated request |
| `donor_id` | `uuid` | FK → users.id | Pledging donor |
| `status` | `text` | NOT NULL | `pledged`, `selected`, `rejected`, `completed` |
| `pledged_at` | `timestamp` | — | When pledge was made |
| `selected_at` | `timestamp` | — | When donor was selected |
| `completed_at` | `timestamp` | — | When donation was confirmed |
| `requester_confirmed` | `boolean` | default `false` | Requester's confirmation |
| `donor_confirmed` | `boolean` | default `false` | Donor's confirmation |

</details>

### Migrations

> Not Determined — No SQL migration files found in the repository. Database schema should be managed via Supabase Dashboard or a `supabase/migrations/` directory.

### Seed Data

> Not Determined — No seed files present. For development, use the Supabase Dashboard SQL editor to insert test data.

---

## 🧩 Project Architecture

### Design Patterns

| Pattern | Where | Why |
|---------|-------|-----|
| **Service Layer** | `src/services/` | Encapsulates all Supabase interactions; components never call `supabase.from()` directly |
| **Context Provider** | `src/contexts/AuthContext.tsx` | Centralized auth state accessible throughout the component tree |
| **Presentational/Container** | Screens consume services | Screens handle orchestration; cards/components are purely presentational |
| **Barrel Exports** | `src/theme/index.ts`, `src/types/index.ts` | Clean import paths |
| **Design Tokens** | `src/theme/` | Consistent colors, typography, spacing across all screens |
| **Validation Utilities** | `src/utils/validation.ts` | Centralized input validation and sanitization |
| **Higher-Order Component** | `requireAuth` in AuthContext | Protects routes from unauthenticated access |

### Dependency Flow

```mermaid
graph TD
    App[App.tsx] --> AuthProvider
    AuthProvider --> AppNavigator
    AppNavigator --> AuthStack
    AppNavigator --> MainTabs
    AppNavigator --> RequestDetail

    AuthStack --> LoginScreen
    AuthStack --> OTPScreen
    AuthStack --> CompleteProfileScreen

    MainTabs --> HomeScreen
    MainTabs --> MyPledgesScreen
    MainTabs --> CreateRequestScreen
    MainTabs --> ProfileScreen

    HomeScreen --> RequestService
    HomeScreen --> RequestCard
    MyPledgesScreen --> PledgeService
    MyPledgesScreen --> PledgeCard
    CreateRequestScreen --> RequestService
    ProfileScreen --> UserService

    RequestService --> SupabaseClient
    PledgeService --> SupabaseClient
    UserService --> SupabaseClient
    AuthService --> SupabaseClient

    subgraph Theme["Design System"]
        colors
        typography
        spacing
    end

    HomeScreen --> Theme
    RequestCard --> Theme
    PledgeCard --> Theme
```

### Layer Responsibilities

| Layer | Responsibility | Cannot Do |
|-------|---------------|-----------|
| **Screens** | Layout, user interaction, navigation | Direct DB queries |
| **Components** | Render UI, emit events | Business logic, API calls |
| **Services** | API calls, data transformation | UI rendering, navigation |
| **Contexts** | Global state management | API calls (delegates to services) |
| **Theme** | Visual constants | Logic of any kind |
| **Utils** | Pure helper functions | Side effects, API calls |
| **Types** | Type definitions | Runtime code |

---

## 💡 Core Business Logic

### 1. Blood Request Matching

The matching engine runs as a **Supabase Edge Function** triggered by a database webhook on `INSERT` to `blood_requests`:

1. New request is inserted with `blood_type_needed`, `city`, and `area`
2. Edge Function queries `users` table for donors where:
   - `city` matches request city
   - `blood_type` is compatible with `blood_type_needed`
   - `is_available = true`
   - `next_eligible_date` is NULL or in the past
3. Matching donors receive push notifications via Expo Push API

### 2. Pledge Lifecycle

```
pledged → selected → completed
                  ↘ rejected
```

| Status | Meaning |
|--------|---------|
| `pledged` | Donor has volunteered for the request |
| `selected` | Requester chose this donor (Hand-off occurs) |
| `completed` | Both parties confirmed the donation |
| `rejected` | Requester chose a different donor |

### 3. Dual Confirmation

Donation completion requires **both** donor and requester confirmation:

```typescript
// When both confirm:
if (isDonorConfirmed && isRequesterConfirmed) {
  pledge.status = 'completed';
  donor.next_eligible_date = today + 3 months;
  donor.lives_saved_count++;
}
```

### 4. Hand-off Communication

No in-app chat exists. Once a requester selects a donor:
- Requester sees donor's name + WhatsApp button
- Donor sees requester's name + WhatsApp button
- WhatsApp opens with a pre-filled message: _"Hi, I'm responding to your blood request on the app!"_

### 5. Donor Eligibility

After completing a donation, donors enter a **3-month cooldown period**:
- `last_donation_date` is set to current date
- `next_eligible_date` is set to current date + 3 months
- During cooldown, the UI shows "Not Eligible Yet" status
- The matching engine excludes ineligible donors

---

## 🗺 Codebase Walkthrough

### For New Developers

1. **Start at `App.tsx`** — The entry point wraps everything in `AuthProvider` and renders `AppNavigator`

2. **Understand the navigation** (`src/navigation/AppNavigator.tsx`):
   - Root Stack: `Auth` (login flow) → `Main` (tab bar) + `RequestDetail` (modal)
   - Auth Stack: Login → OTP → CompleteProfile
   - Tab Navigator: Home | My Pledges | Post Request | Chats | Profile

3. **Follow the data flow** — Pick any screen (e.g., `HomeScreen`):
   - Screen calls `RequestService.fetchRequests()` on mount
   - Service queries Supabase and returns typed data
   - Screen renders data using `RequestCard` component
   - User actions (pledge, navigate) trigger service calls or navigation

4. **Explore the service layer** (`src/services/`):
   - Each service is a static class or object with async methods
   - All methods handle auth checks and throw descriptive errors
   - Services are the ONLY layer that imports `supabase` client

5. **Check the types** (`src/types/index.ts`):
   - All database entities have TypeScript interfaces
   - Enum types (`Urgency`, `RequestStatus`, `PledgeStatus`) constrain values
   - Relationship types (e.g., `Pledge.donor?: User`) model joins

6. **Theme system** (`src/theme/`):
   - Import `{ colors, typography, spacing }` from `'../../theme'`
   - Never use hardcoded colors or font sizes

---

## 🐛 Logging & Debugging

### Reactotron Integration

The app uses **Reactotron** for development debugging:

```typescript
import { log, logError, logNetwork, trackStateChange } from '../config/reactotron';

// Log general messages
log('User loaded profile', { userId: '...' });

// Log errors
logError(new Error('Failed to fetch'));

// Log network requests
logNetwork(request, response);

// Track state changes
trackStateChange('SET_USER', newState);
```

### Setup

1. Install [Reactotron](https://github.com/infinitered/reactotron) desktop app
2. Start the app in development mode
3. Reactotron connects automatically to `localhost:9090`

### Production Logging

> Not Determined — No production logging or crash reporting service (e.g., Sentry, Bugsnag) is currently configured.

---

## ⚠️ Error Handling

### Strategy

| Layer | Approach |
|-------|----------|
| **Services** | Throw descriptive `Error` objects with user-friendly messages |
| **Screens** | `try/catch` blocks with `Alert.alert()` for user feedback |
| **Components** | Error boundaries (not yet implemented) |
| **Auth** | Catch errors and redirect to login on session expiry |

### Patterns Used

```typescript
// Service layer — throws on failure
static async signInWithEmail(email: string): Promise<void> {
  const { error } = await supabase.auth.signInWithOtp({ email });
  if (error) throw new Error(error.message);
}

// Screen layer — catches and alerts user
try {
  await AuthService.signInWithEmail(email);
  navigation.navigate('OTP', { email });
} catch (error: any) {
  Alert.alert('Error', error.message || 'Failed to send OTP.');
}
```

### Edge Cases Handled

- Request expiration (via background Edge Function)
- Eligibility guard (prevents pledge if within 3-month cooldown)
- Invalid push token cleanup (matching engine removes stale tokens)
- Partial completion (handles state where only one party has confirmed)
- Network failures (loading states + retry buttons)

---

## 📊 Performance Considerations

| Area | Implementation |
|------|---------------|
| **New Architecture** | React Native New Architecture enabled (`newArchEnabled: true`) for faster rendering |
| **FlatList** | Used for all list views (home feed, pledges) with `keyExtractor` for efficient re-renders |
| **Pull-to-refresh** | `RefreshControl` for manual data refresh without full re-mount |
| **Memoization** | `useMemo` for filtered requests list; `useCallback` for fetch functions |
| **Conditional rendering** | Loading spinners shown during async operations |
| **Minimal re-renders** | Presentational components receive only needed props |
| **AsyncStorage sessions** | Avoids re-authentication on every app launch |
| **Token auto-refresh** | Supabase handles JWT refresh transparently |

### Recommendations for Scale

- Add `react-query` or `SWR` for caching and background refetching
- Implement pagination for request lists (currently fetches all open requests)
- Add image optimization (profile photos)
- Consider Supabase Realtime subscriptions for live feed updates

---

## 🔒 Security

### Authentication

- Email OTP via Supabase — no passwords stored
- JWT-based session tokens stored in AsyncStorage
- Auto-refresh prevents session hijacking via expired tokens
- `detectSessionInUrl: false` prevents deeplink-based session attacks

### Input Validation (`src/utils/validation.ts`)

| Validator | Rules |
|-----------|-------|
| `validatePhone` | Indian format: starts with 6-9, exactly 10 digits |
| `validateBloodType` | Only accepts: A+, A-, B+, B-, AB+, AB-, O+, O- |
| `validateUrgency` | Only accepts: critical, urgent, normal |
| `validateName` | 2-100 characters |
| `validateCity` | 2-100 characters |
| `validateArea` | 2-100 characters |
| `sanitizeInput` | Trims whitespace, strips `<>` tags, limits to 500 chars |

### Data Privacy (DPDP 2023)

- Explicit consent collected via `ConsentCheckbox` component during signup
- "Delete My Data" screen allows complete account and data deletion
- Phone numbers hidden by default — only revealed after donor selection
- Patient names never shown to donors (only blood type, location, urgency)
- Data minimization: only collects what's needed for matching

### Supabase RLS

Row-Level Security policies should be configured to:
- Prevent users from accessing other users' private data
- Restrict pledge visibility to relevant parties
- Enforce contact info reveal only after status = `selected`

### OWASP Considerations

| Risk | Mitigation |
|------|-----------|
| Injection | Supabase SDK uses parameterized queries |
| XSS | `sanitizeInput()` strips HTML tags; React Native doesn't render raw HTML |
| Broken Auth | OTP + JWT + auto-refresh |
| Data Exposure | RLS policies + privacy-first hand-off model |
| Rate Limiting | Recommended via Supabase Edge Functions (Phase 2) |

---

## 🧪 Testing

### Current Status

> Not Determined — No test files, test framework configuration, or test scripts are present in the codebase.

### Recommended Setup

```bash
# Install testing dependencies
pnpm add -D jest @testing-library/react-native @testing-library/jest-native

# Add to package.json scripts:
"test": "jest",
"test:coverage": "jest --coverage"
```

### Planned Test Strategy (from design spec)

| Type | Tool | Coverage |
|------|------|----------|
| Unit Tests | Jest | Services (RequestService, PledgeService) |
| Integration Tests | Jest + Supabase Test Helpers | Edge Function triggers, DB webhooks |
| E2E Tests | Playwright / Maestro | Full flows: Request → Pledge → Complete |

---

## 🧹 Linting & Formatting

### Current Status

> Not Determined — No ESLint, Prettier, or other linting configurations found in the codebase.

### Recommended Setup

```bash
# Install
pnpm add -D eslint prettier @typescript-eslint/eslint-plugin @typescript-eslint/parser

# Suggested scripts
"lint": "eslint src/ --ext .ts,.tsx",
"format": "prettier --write 'src/**/*.{ts,tsx}'"
```

---

## 🐞 Troubleshooting

| Issue | Solution |
|-------|----------|
| `EXPO_PUBLIC_SUPABASE_URL` not loaded | Restart Metro bundler after editing `.env` |
| OTP email not received | Check Supabase Auth settings; ensure email provider is configured |
| Reactotron not connecting | Ensure desktop app is running on port 9090; check `adb reverse tcp:9090 tcp:9090` for Android |
| `react-native-url-polyfill` errors | Ensure it's imported at the top of `client.ts` |
| AsyncStorage warnings | Normal during development; ensure `@react-native-async-storage/async-storage` is properly linked |
| Navigation type errors | Ensure `@react-navigation/*` packages are all v7.x |
| Web build fails | Check `react-native-web` compatibility with RN 0.85 |
| Push notifications not working | Requires physical device; Expo Go has limitations with push |
| "User not authenticated" errors | Session may have expired; sign out and back in |

---

## ❓ FAQ

<details>
<summary><strong>Why Email OTP instead of Phone OTP?</strong></summary>

Phone OTP requires an SMS provider (Twilio, etc.) which incurs per-message costs. Email OTP via Supabase is completely free, making it ideal for an early-stage app targeting zero operational cost.
</details>

<details>
<summary><strong>Why no in-app chat?</strong></summary>

In-app chat requires moderation infrastructure to prevent abuse, adds legal liability, and significantly increases development complexity. The "Hand-off" approach (reveal contact + WhatsApp link) provides communication without these burdens.
</details>

<details>
<summary><strong>Why is the 3-month cooldown hardcoded?</strong></summary>

The 3-month (90-day) interval follows standard medical guidelines for blood donation frequency. This is enforced at the service layer when a donation is confirmed.
</details>

<details>
<summary><strong>Can hospitals use the app?</strong></summary>

Yes — the `UserRole` type includes `'hospital'`. Hospital accounts can post requests on behalf of patients. Phase 3 includes hospital verification via NABH/FDA registration.
</details>

<details>
<summary><strong>Is this HIPAA compliant?</strong></summary>

HIPAA is a US regulation. This app targets India and follows the **Digital Personal Data Protection Act (DPDP) 2023**. Patient names are never exposed to donors, and data minimization principles are applied.
</details>

<details>
<summary><strong>How is blood type compatibility handled?</strong></summary>

The matching engine (Supabase Edge Function) implements blood type compatibility rules. For example, O- donors are universal donors and match all requests.
</details>

---

## ⚠️ Known Limitations

| Limitation | Impact | Planned Fix |
|-----------|--------|-------------|
| No offline support | App requires internet connection | Add offline queue with sync |
| No pagination | All open requests loaded at once | Implement cursor-based pagination |
| No image uploads | Profile photos are URL-only | Add Supabase Storage integration |
| Chats tab is placeholder | Shows "Coming Soon" | May remain placeholder (Hand-off model) |
| No real-time updates | Feed requires manual refresh | Add Supabase Realtime subscriptions |
| No push notification UI | Notifications delivered but no in-app center | Build notification center screen |
| No unit tests | No automated quality checks | Add Jest + Testing Library |
| No CI/CD pipeline | Manual builds only | Add GitHub Actions |
| Blood type optional in profile | Matching may miss users | Make blood type required |
| No rate limiting | Potential abuse of OTP/pledge | Add Edge Function rate limits |

---

## 🗓 Roadmap

### Phase 1 — MVP (Current) ✅

- [x] Email OTP authentication
- [x] User profile with blood type and location
- [x] Create blood requests with urgency levels
- [x] Pledge system (volunteer for requests)
- [x] Donor selection and Hand-off (WhatsApp)
- [x] Dual confirmation for donation completion
- [x] Design system (colors, typography, spacing)
- [x] Profile editing
- [x] Data deletion (DPDP compliance)

### Phase 2 — Compliance & Polish

- [ ] Consent flow audit and legal review
- [ ] Accessibility testing with TalkBack/VoiceOver
- [ ] Input validation on all forms
- [ ] Rate limiting on Edge Functions
- [ ] Push notification center
- [ ] Supabase Realtime subscriptions
- [ ] Unit and integration tests
- [ ] CI/CD pipeline (GitHub Actions + EAS)
- [ ] Production error tracking (Sentry)

### Phase 3 — Enhanced Trust & Scale

- [ ] Hospital verification (NABH/FDA registration)
- [ ] Optional Aadhaar identity verification
- [ ] Admin dashboard for moderation
- [ ] Audit logs for data access
- [ ] Multi-language support (Hindi, Marathi, etc.)
- [ ] Blood bank inventory integration
- [ ] Analytics dashboard
- [ ] Gamification (leaderboards, badges)

---

## 🤝 Contributing Guide

### Getting Started

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Make your changes
4. Run the app and verify: `pnpm run start`
5. Commit using conventional commits
6. Push and open a Pull Request

### Branch Naming Convention

| Type | Pattern | Example |
|------|---------|---------|
| Feature | `feature/description` | `feature/notification-center` |
| Bug Fix | `fix/description` | `fix/otp-validation` |
| Refactor | `refactor/description` | `refactor/service-layer` |
| Docs | `docs/description` | `docs/api-documentation` |

### Commit Conventions

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add push notification center
fix: resolve OTP auto-submit race condition
docs: update API documentation
refactor: extract matching logic to utility
chore: upgrade expo to v54.1.0
```

### Pull Request Process

1. Ensure your branch is up to date with `main`
2. Fill out the PR template (summary, testing, screenshots)
3. Request review from at least one maintainer
4. Address review feedback
5. Squash and merge after approval

### Coding Standards

- **TypeScript strict mode** — no `any` unless absolutely necessary
- **Service layer** — never call `supabase.from()` in components
- **Theme tokens** — use `colors`, `typography`, `spacing` from theme
- **Accessibility** — all interactive elements must have `accessibilityRole` and `accessibilityLabel`
- **Error handling** — services throw, screens catch and alert

---

## 🏷 Versioning Strategy

This project follows [Semantic Versioning](https://semver.org/):

```
MAJOR.MINOR.PATCH
```

| Type | When |
|------|------|
| **MAJOR** | Breaking changes to API, database schema, or auth flow |
| **MINOR** | New features (e.g., notification center, hospital verification) |
| **PATCH** | Bug fixes, performance improvements, dependency updates |

**Current Version:** `1.0.0`

---

## 📄 License

This project is licensed under the **MIT License**.

```
MIT License

Copyright (c) 2026 LifeConnect

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
```

---

## 🙏 Credits & Acknowledgements

### Technologies

- [Expo](https://expo.dev/) — Universal React Native platform
- [Supabase](https://supabase.com/) — Open-source Firebase alternative
- [React Navigation](https://reactnavigation.org/) — Routing and navigation
- [Reactotron](https://github.com/infinitered/reactotron) — Desktop debugging
- [React Native](https://reactnative.dev/) — Cross-platform mobile framework

### Design

- **Font Families:** Figtree (headings), Noto Sans (body text)
- **Color Palette:** Teal-based primary (`#0891B2`) with urgency-coded accents
- **Accessibility:** WCAG 2.1 AA guidelines followed

### Inspiration

Built to address the critical blood shortage in India by leveraging modern mobile technology to connect donors with recipients in real-time.

---

## 📞 Support & Contact

| Channel | Details |
|---------|---------|
| Issues | [GitHub Issues](https://github.com/your-org/blood-donor-app/issues) |
| Discussions | [GitHub Discussions](https://github.com/your-org/blood-donor-app/discussions) |
| Email | Not Determined |
| Documentation | [`docs/`](./docs/) directory |

---

## 📖 Glossary

| Term | Definition |
|------|-----------|
| **Pledge** | A donor's commitment to fulfill a blood request |
| **Hand-off** | The moment contact info is revealed between donor and requester |
| **Dual Confirmation** | Both donor and requester must confirm donation completion |
| **Cooldown** | 3-month period after donation where a donor is ineligible |
| **Edge Function** | Serverless function running on Supabase (Deno runtime) |
| **Matching Engine** | Automated system that finds compatible donors for requests |
| **RLS** | Row-Level Security — PostgreSQL policies controlling data access |
| **OTP** | One-Time Password — sent via email for authentication |
| **DPDP** | Digital Personal Data Protection Act (India, 2023) |
| **BaaS** | Backend-as-a-Service — Supabase provides DB, Auth, and Functions |

---

<p align="center">
  <strong>Made with ❤️ for saving lives</strong><br/>
  <sub>LifeConnect — Every drop counts.</sub>
</p>
