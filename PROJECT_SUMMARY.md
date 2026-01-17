# FaithSpark - Project Summary

## Overview

**FaithSpark** is a Christian youth connection platform designed for ages 18-35 to form intentional relationships based on shared faith, values, and interests.

## Project Structure

```
faithSpark/
├── FAITHSPARK_DOCUMENTATION.md      # Complete technical documentation
├── PROJECT_SUMMARY.md               # This file
├── brief.txt                        # Original requirements
├── FaithSpark_Product_Blueprint.docx
├── WhatsApp Image (design prototype)
│
├── faithspark-backend/              # Spring Boot API
│   ├── src/main/java/com/faithspark/
│   │   ├── model/                   # JPA entities (User, Match, Message, etc.)
│   │   ├── repository/              # Data access layer
│   │   ├── service/                 # Business logic (to be implemented)
│   │   ├── controller/              # REST API endpoints (to be implemented)
│   │   ├── dto/                     # Request/Response objects
│   │   ├── security/                # JWT & authentication (to be implemented)
│   │   └── util/                    # Utilities
│   ├── src/main/resources/
│   │   ├── application.yml
│   │   ├── application-dev.yml
│   │   └── application-prod.yml
│   ├── pom.xml
│   └── README.md
│
├── faithspark-web/                  # Next.js Web App
│   ├── src/
│   │   ├── app/                     # Next.js App Router
│   │   │   ├── page.tsx             # Landing page ✓
│   │   │   ├── layout.tsx
│   │   │   ├── providers.tsx
│   │   │   └── globals.css
│   │   ├── components/              # Reusable components
│   │   ├── lib/
│   │   │   ├── api/client.ts        # Axios client
│   │   │   └── utils.ts
│   │   └── types/                   # TypeScript types
│   ├── package.json
│   ├── tailwind.config.ts
│   ├── next.config.js
│   └── README.md
│
└── faithspark-mobile/               # React Native (Expo)
    ├── src/
    │   ├── screens/
    │   │   └── WelcomeScreen.tsx    # Welcome screen ✓
    │   ├── components/
    │   ├── navigation/
    │   │   └── AppNavigator.tsx
    │   ├── services/
    │   │   └── api/client.ts
    │   ├── theme/
    │   │   └── colors.ts
    │   └── types/
    ├── App.tsx
    ├── package.json
    ├── app.json
    └── README.md
```

## Tech Stack

### Backend
- **Framework**: Spring Boot 3.x
- **Language**: Java 17+
- **Database**: PostgreSQL 15+
- **Authentication**: JWT + Spring Security
- **Real-time**: WebSocket
- **Cache**: Redis
- **Storage**: AWS S3

### Web (Next.js)
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + Radix UI
- **State**: Zustand
- **Data**: React Query
- **Real-time**: Socket.io Client

### Mobile (React Native)
- **Framework**: Expo
- **Language**: TypeScript
- **Styling**: NativeWind (Tailwind for RN)
- **Navigation**: React Navigation
- **State**: Zustand
- **Data**: React Query
- **Real-time**: Socket.io Client

## Design System

### Colors
- **Primary**: `#F59E0B` (Dark Yellow/Gold)
- **Secondary**: `#A855F7` (Soft Purple)
- **Neutrals**: White to Black grays

### Design Principles
- **Minimalist** - Clean, uncluttered interfaces
- **Premium** - Soft shadows, rounded corners
- **Peaceful** - Generous whitespace
- **Faith-centered** - Intentional, not flashy
- Inspired by: Hinge + Bumble + calm aesthetics

## Features

### Phase 1 - Core Features (Current)
- [x] Documentation complete
- [x] Backend project structure
- [x] Web app infrastructure
- [x] Mobile app infrastructure
- [x] Welcome/Landing page (Web + Mobile)
- [ ] Login page (Web + Mobile)
- [ ] Registration page (Web + Mobile)
- [ ] User authentication backend

### Phase 2 - Matching & Profiles
- [ ] Profile setup & onboarding
- [ ] Matching algorithm
- [ ] Match discovery interface
- [ ] User profiles

### Phase 3 - Messaging
- [ ] Real-time chat
- [ ] Message history
- [ ] Typing indicators
- [ ] Read receipts

### Phase 4 - Community
- [ ] Events listing
- [ ] RSVP functionality
- [ ] Scripture/Inspiration section
- [ ] Safety features (report/block)

## Current Status

### ✅ Completed
1. **Full Documentation** - 100+ page comprehensive guide
2. **Backend Setup** - Spring Boot project with:
   - All database models (User, Match, Message, Event, etc.)
   - Repository layer
   - Configuration files
   - Maven setup
3. **Web Frontend Setup** - Next.js with:
   - App Router structure
   - Tailwind configuration
   - API client
   - Landing page
4. **Mobile Setup** - Expo/React Native with:
   - Navigation structure
   - Theme configuration
   - API client
   - Welcome screen

### 🔄 In Progress
- Building UI screens in parallel for both platforms

### 📋 Next Steps
1. **Login Page** (Web + Mobile) - Next
2. **Registration Page** (Web + Mobile)
3. **Backend Authentication** - JWT, login/register endpoints
4. **Profile Onboarding** (Web + Mobile)
5. **Match Discovery** (Web + Mobile)
6. **Messaging** (Web + Mobile)

## Getting Started

### Prerequisites
- Java 17+
- Node.js 18+
- PostgreSQL 15+
- Expo CLI (for mobile)

### Backend
```bash
cd faithspark-backend

# Configure database in application-dev.yml
# Default: localhost:5432/faithspark_dev

# Run
./mvnw spring-boot:run
```

### Web
```bash
cd faithspark-web
npm install
npm run dev

# Opens on http://localhost:3000
```

### Mobile
```bash
cd faithspark-mobile
npm install
npm start

# Scan QR with Expo Go app
# or press 'i' for iOS simulator
# or press 'a' for Android emulator
```

## Development Strategy

### Parallel Development Approach
For each feature, we build:
1. **Web page/component** - Next.js
2. **Mobile screen/component** - React Native
3. **Backend endpoint** (if needed) - Spring Boot

This ensures:
- ✅ Design consistency across platforms
- ✅ Unified user experience
- ✅ Shared TypeScript types
- ✅ Faster development feedback

### Build Order
1. Authentication pages → Auth backend
2. Onboarding flow → User service
3. Match discovery → Matching algorithm
4. Messaging → WebSocket + Message service
5. Community features → Events service
6. Safety features → Reports/Blocking

## Key Files to Review

### Documentation
- `FAITHSPARK_DOCUMENTATION.md` - Complete technical spec (architecture, API, database, deployment)
- `PROJECT_SUMMARY.md` - This overview
- `faithspark-backend/README.md` - Backend setup guide
- `faithspark-web/README.md` - Web app guide
- `faithspark-mobile/README.md` - Mobile app guide

### Configuration
- `faithspark-backend/src/main/resources/application-dev.yml` - Backend config
- `faithspark-web/.env.local` - Web environment variables
- `faithspark-web/tailwind.config.ts` - Design system (web)
- `faithspark-mobile/src/theme/colors.ts` - Design system (mobile)

### Core Files
- `faithspark-backend/src/main/java/com/faithspark/model/User.java` - User entity
- `faithspark-web/src/lib/api/client.ts` - API client (web)
- `faithspark-mobile/src/services/api/client.ts` - API client (mobile)

## API Endpoints (Planned)

### Authentication
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/verify-email`

### Users
- `GET /api/users/profile`
- `PUT /api/users/profile`
- `POST /api/users/profile/images`

### Matches
- `GET /api/matches/suggestions`
- `POST /api/matches/like`
- `POST /api/matches/pass`

### Messages
- `GET /api/messages/:matchId`
- `POST /api/messages`

### Events
- `GET /api/events`
- `POST /api/events/join`

## Database Schema

### Core Tables
- `users` - User profiles
- `user_preferences` - Matching preferences
- `interests` - Master interest list
- `user_interests` - User-interest relationships
- `matches` - Match records
- `messages` - Chat messages
- `events` - Community events
- `event_participants` - Event RSVPs
- `reports` - Safety reports
- `blocked_users` - Blocked relationships

## Color Reference

```
Primary (Dark Yellow):
#F59E0B - Main brand color

Secondary (Purple):
#A855F7 - Accent color

Neutrals:
#FFFFFF - White
#FAFAFA - Background
#171717 - Text
```

## Estimated Timeline

- **Phase 1** (Current): Core setup - 1 week
- **Phase 2**: Authentication & Onboarding - 2 weeks
- **Phase 3**: Matching & Profiles - 2 weeks
- **Phase 4**: Messaging - 2 weeks
- **Phase 5**: Community Features - 1 week
- **Phase 6**: Testing & Polish - 1 week

**Total**: ~9-10 weeks for MVP

## Notes

- **IMPORTANT**: Don't compile backend automatically - you will ask me to compile it
- Design is youthful but mature, premium feel
- Focus on intentional connections, not casual dating
- Safety and faith-centered features are priority
- Group-friendly activities emphasized

## Resources

- [Spring Boot Docs](https://spring.io/projects/spring-boot)
- [Next.js Docs](https://nextjs.org/docs)
- [Expo Docs](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)
- [Tailwind CSS](https://tailwindcss.com/)

---

*Last Updated: January 2025*
*Status: Foundation Complete, Building UI*
