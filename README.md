# Plogg-It

## Map-based community trash reporting app where users drop pins to report and resolve trash hotspots

---

## Table of Contents

- [About](#about)
- [Demo](#demo)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Mobile (iOS & Android)](#mobile-ios--android)
- [Database & Auth](#database--auth)
- [Developer Tools](#developer-tools)
- [Getting Started](#getting-started)

---

## About

Plogg Club is a community-driven map application that lets users drop pins on a map to report trash hotspots in their area and mark them as cleaned up. It is built as a Next.js web app with companion iOS and Android apps powered by Capacitor, making the same web experience available as a native mobile application.

---

## Demo

Watch a walkthrough of Plogg-It on YouTube:

[![Plogg-It demo video](https://img.youtube.com/vi/6bB_Ijlc850/maxresdefault.jpg)](https://www.youtube.com/watch?v=6bB_Ijlc850)

---

## Tech Stack

- **Framework:** Next.js 15 (App Router) with React 19 and Turbopack
- **Styling:** Tailwind CSS v4
- **Database & Storage:** Supabase (PostgreSQL + file storage)
- **Authentication:** Clerk, integrated with Supabase via Third-Party Auth
- **Mobile:** Capacitor wrapping the web app for iOS and Android (app ID `club.plogg.app`)
- **Language:** TypeScript throughout
- **Package Manager:** npm with workspaces (Node >= 20)

---

## Project Structure

```
/                         # Next.js 15 App Router root
├── packages/             # Shared npm workspace packages
├── supabase/
│   └── migrations/       # Supabase SQL migrations
├── ios/                  # Capacitor iOS project (Xcode + Swift Package Manager)
│   └── App/              # iOS app target, assets, and Info.plist
├── android/              # Capacitor Android project
│   └── app/src/main/     # Android source, assets, and resources
├── scripts/              # Developer utility scripts (Playwright, etc.)
└── .claude/              # Claude Code agent configuration and skills
```

The Next.js app lives at the repository root. Shared code is organized under `packages/*` as npm workspaces.

---

## Mobile (iOS & Android)

Both mobile apps are Capacitor shells around the Next.js web app, sharing a single `capacitor.config.ts`. The application ID is `club.plogg.app` for both platforms. Splash screens are provided for all screen densities and both light and dark modes.

- **iOS** — an Xcode project under `ios/App` that pulls in Capacitor via Swift Package Manager. `AppDelegate.swift` and the standard Capacitor bridge view controller host the web layer; native config lives in `Info.plist`.
- **Android** — `MainActivity.java` simply extends Capacitor's `BridgeActivity`, letting the web layer handle all application logic, and it targets a modern Android SDK.

---

## Database & Auth

**Supabase** handles the PostgreSQL database and file storage. Migrations are managed with the Supabase CLI:

```bash
supabase migration new <name>
supabase db push
```

**Clerk** is the identity provider. It integrates with Supabase using Supabase's Third-Party Auth, meaning Clerk JWTs are accepted directly by the Supabase client without a separate user sync step.

---

## Developer Tools

### Playwright Browser Skill

A Playwright script is available for visual testing, screenshots, and DOM inspection against the running dev server at `http://localhost:3000`:

```bash
npx tsx scripts/playwright-browse.ts screenshot http://localhost:3000
npx tsx scripts/playwright-browse.ts screenshot-full http://localhost:3000
```

### Code Style

Prettier is configured with single quotes, semicolons, trailing commas, and a print width of 100. Run formatting with:

```bash
npm run format
```

---

## Getting Started

Ensure you are running **Node >= 20** and have npm available.

```bash
npm install
```

Copy `.env.example` to `.env.local` and fill in your Supabase and Clerk credentials.

```bash
npm run dev        # Start the dev server with Turbopack
npm run build      # Production build
npm run typecheck  # TypeScript check across root and all workspaces
npm run lint       # Next.js ESLint
```

The app runs on `http://localhost:3000` by default.