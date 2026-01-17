# FaithSpark - Comprehensive Development Guide

## Table of Contents
1. [Project Overview](#project-overview)
2. [Design System](#design-system)
3. [Architecture](#architecture)
4. [Database Schema](#database-schema)
5. [Backend API Specification](#backend-api-specification)
6. [Frontend Architecture](#frontend-architecture)
7. [Mobile Architecture](#mobile-architecture)
8. [Development Strategy](#development-strategy)
9. [Security & Privacy](#security--privacy)
10. [Deployment Guide](#deployment-guide)

---

## Project Overview

### Vision
FaithSpark is a faith-centered connection platform for Christian youth (ages 18-35) to form intentional relationships based on shared values, interests, and faith alignment.

### Core Differentiators
- **Intentional Connections** - Focus on compatibility over casual swiping
- **Faith-Centered** - Christian values at the core without being overly religious
- **Safety First** - Group-friendly activities, verification, community guidelines
- **Premium Experience** - Clean, calm, mature interface (Hinge/Bumble inspired)

### Tech Stack

#### Backend
- **Framework**: Spring Boot 3.x
- **Language**: Java 17+
- **Database**: PostgreSQL 15+
- **Authentication**: JWT + Spring Security
- **File Storage**: AWS S3 (for profile images)
- **Real-time**: WebSocket (for messaging)
- **Cache**: Redis (for sessions, matching)

#### Web Application
- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **State Management**: Zustand
- **API Client**: Axios + React Query
- **Real-time**: Socket.io-client

#### Mobile Application
- **Framework**: React Native (Expo)
- **Language**: TypeScript
- **Navigation**: React Navigation
- **Styling**: NativeWind (Tailwind for RN)
- **State Management**: Zustand
- **API Client**: Axios + React Query
- **Real-time**: Socket.io-client

---

## Design System

### Color Palette

#### Primary Colors
```css
/* Primary - Dark Yellow/Gold */
--primary-50: #FFFBEB;
--primary-100: #FEF3C7;
--primary-200: #FDE68A;
--primary-300: #FCD34D;
--primary-400: #FBBF24;
--primary-500: #F59E0B;  /* Main brand color */
--primary-600: #D97706;
--primary-700: #B45309;
--primary-800: #92400E;
--primary-900: #78350F;

/* Secondary - Soft Lavender/Purple (for accents) */
--secondary-50: #FAF5FF;
--secondary-100: #F3E8FF;
--secondary-200: #E9D5FF;
--secondary-300: #D8B4FE;
--secondary-400: #C084FC;
--secondary-500: #A855F7;
--secondary-600: #9333EA;
--secondary-700: #7E22CE;
--secondary-800: #6B21A8;
--secondary-900: #581C87;
```

#### Neutral Colors
```css
/* Neutrals - For backgrounds and text */
--neutral-0: #FFFFFF;
--neutral-50: #FAFAFA;
--neutral-100: #F5F5F5;
--neutral-200: #E5E5E5;
--neutral-300: #D4D4D4;
--neutral-400: #A3A3A3;
--neutral-500: #737373;
--neutral-600: #525252;
--neutral-700: #404040;
--neutral-800: #262626;
--neutral-900: #171717;
```

#### Semantic Colors
```css
/* Success */
--success: #10B981;
--success-light: #D1FAE5;

/* Error */
--error: #EF4444;
--error-light: #FEE2E2;

/* Warning */
--warning: #F59E0B;
--warning-light: #FEF3C7;

/* Info */
--info: #3B82F6;
--info-light: #DBEAFE;
```

### Typography

#### Font Families
```css
/* Primary Font - Clean and modern */
--font-primary: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;

/* Display Font - For headings (optional) */
--font-display: 'Plus Jakarta Sans', 'Inter', sans-serif;
```

#### Font Sizes
```css
--text-xs: 12px;    /* 0.75rem */
--text-sm: 14px;    /* 0.875rem */
--text-base: 16px;  /* 1rem */
--text-lg: 18px;    /* 1.125rem */
--text-xl: 20px;    /* 1.25rem */
--text-2xl: 24px;   /* 1.5rem */
--text-3xl: 30px;   /* 1.875rem */
--text-4xl: 36px;   /* 2.25rem */
--text-5xl: 48px;   /* 3rem */
```

#### Font Weights
```css
--font-normal: 400;
--font-medium: 500;
--font-semibold: 600;
--font-bold: 700;
```

### Spacing System
```css
--space-1: 4px;
--space-2: 8px;
--space-3: 12px;
--space-4: 16px;
--space-5: 20px;
--space-6: 24px;
--space-8: 32px;
--space-10: 40px;
--space-12: 48px;
--space-16: 64px;
--space-20: 80px;
```

### Border Radius
```css
--radius-sm: 8px;
--radius-md: 12px;
--radius-lg: 16px;
--radius-xl: 20px;
--radius-full: 9999px;
```

### Shadows
```css
--shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
--shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
--shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
--shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
```

### Design Principles

1. **Minimalism** - Remove 40-50% of unnecessary icons and decorations
2. **Whitespace** - Generous spacing between elements
3. **Consistency** - Uniform card shapes and component patterns
4. **Premium Feel** - Soft shadows, rounded corners, quality imagery
5. **Emotional Safety** - Calm colors, peaceful layouts, clear hierarchy
6. **Maximum 2 Primary Actions** - Per screen to avoid cognitive overload

### Component Guidelines

#### Cards
- White background with `--shadow-md`
- Border radius: `--radius-lg` (16px)
- Padding: `--space-6` (24px)
- Thin border: `1px solid --neutral-200`

#### Buttons
```css
/* Primary Button */
background: --primary-500
color: white
padding: 12px 24px
border-radius: --radius-xl (20px)
font-weight: --font-semibold

/* Secondary Button */
background: white
color: --primary-600
border: 2px solid --primary-500
padding: 12px 24px
border-radius: --radius-xl
```

#### Profile Cards (Match View)
- Large single photo (full width, 60-70% of screen height)
- White background below photo
- Centered name and age (--text-2xl, --font-bold)
- Small faith icon/badge
- Compatibility score (--text-lg)
- Maximum 2 highlight tags
- Like/Pass buttons at bottom

---

## Architecture

### System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                        Client Layer                          │
├──────────────────────┬──────────────────────────────────────┤
│   Next.js Web App    │   React Native Mobile App            │
│   (Port 3000)        │   (Expo)                             │
└──────────┬───────────┴──────────────────┬───────────────────┘
           │                               │
           │         HTTPS/WSS             │
           │                               │
┌──────────▼───────────────────────────────▼───────────────────┐
│                     API Gateway / Load Balancer              │
│                     (NGINX / AWS ALB)                        │
└──────────┬───────────────────────────────────────────────────┘
           │
┌──────────▼───────────────────────────────────────────────────┐
│                   Spring Boot Backend                        │
│                   (Port 8080)                                │
│                                                              │
│  ┌──────────────┐  ┌──────────────┐  ┌─────────────────┐   │
│  │ Auth Service │  │ User Service │  │ Match Service   │   │
│  └──────────────┘  └──────────────┘  └─────────────────┘   │
│                                                              │
│  ┌──────────────┐  ┌──────────────┐  ┌─────────────────┐   │
│  │ Chat Service │  │Event Service │  │ Media Service   │   │
│  └──────────────┘  └──────────────┘  └─────────────────┘   │
└──────┬───────────────────┬────────────────────┬─────────────┘
       │                   │                    │
┌──────▼─────┐  ┌─────────▼────────┐  ┌────────▼─────────┐
│ PostgreSQL │  │     Redis        │  │   AWS S3         │
│  Database  │  │  (Cache/Session) │  │ (File Storage)   │
└────────────┘  └──────────────────┘  └──────────────────┘
```

### Backend Architecture (Spring Boot)

#### Project Structure
```
faithspark-backend/
├── src/main/java/com/faithspark/
│   ├── FaithSparkApplication.java
│   ├── config/
│   │   ├── SecurityConfig.java
│   │   ├── WebSocketConfig.java
│   │   ├── RedisConfig.java
│   │   └── S3Config.java
│   ├── controller/
│   │   ├── AuthController.java
│   │   ├── UserController.java
│   │   ├── MatchController.java
│   │   ├── MessageController.java
│   │   └── EventController.java
│   ├── service/
│   │   ├── AuthService.java
│   │   ├── UserService.java
│   │   ├── MatchService.java
│   │   ├── MessageService.java
│   │   ├── FacialVerificationService.java
│   │   └── NotificationService.java
│   ├── repository/
│   │   ├── UserRepository.java
│   │   ├── MatchRepository.java
│   │   ├── MessageRepository.java
│   │   └── EventRepository.java
│   ├── model/
│   │   ├── User.java
│   │   ├── Match.java
│   │   ├── Message.java
│   │   ├── Event.java
│   │   └── UserPreference.java
│   ├── dto/
│   │   ├── request/
│   │   └── response/
│   ├── security/
│   │   ├── JwtTokenProvider.java
│   │   ├── JwtAuthenticationFilter.java
│   │   └── UserDetailsServiceImpl.java
│   ├── exception/
│   │   ├── GlobalExceptionHandler.java
│   │   └── custom/
│   └── util/
│       ├── MatchingAlgorithm.java
│       └── ValidationUtil.java
├── src/main/resources/
│   ├── application.yml
│   ├── application-dev.yml
│   └── application-prod.yml
└── pom.xml
```

---

## Database Schema

### Entity Relationship Diagram

```
┌─────────────┐         ┌──────────────┐         ┌─────────────┐
│    User     │────────▶│UserPreference│         │   Interest  │
│             │         │              │◀────────│             │
└──────┬──────┘         └──────────────┘         └─────────────┘
       │                                                 ▲
       │                                                 │
       │                ┌──────────────┐                │
       ├───────────────▶│  UserInterest│────────────────┘
       │                └──────────────┘
       │
       │                ┌──────────────┐
       ├───────────────▶│    Match     │
       │                └──────────────┘
       │
       │                ┌──────────────┐
       ├───────────────▶│   Message    │
       │                └──────────────┘
       │
       │                ┌──────────────┐
       └───────────────▶│    Event     │
                        └──────────────┘
```

### Table Definitions

#### Users Table
```sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    age INTEGER NOT NULL CHECK (age >= 18 AND age <= 100),
    gender VARCHAR(20) NOT NULL CHECK (gender IN ('male', 'female', 'other')),
    location_city VARCHAR(100),
    location_state VARCHAR(100),
    location_country VARCHAR(100) DEFAULT 'USA',
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),

    -- Faith Information
    denomination VARCHAR(100),
    church_involvement VARCHAR(50) CHECK (church_involvement IN ('active', 'occasional', 'exploring')),
    faith_bio TEXT,

    -- Profile Information
    bio TEXT,
    profile_image_url VARCHAR(500),
    additional_images JSONB, -- Array of image URLs

    -- Relationship Preferences
    relationship_intention VARCHAR(50) CHECK (relationship_intention IN ('friendship', 'courtship', 'serious_relationship')),
    ideal_first_date VARCHAR(100),

    -- Verification
    is_email_verified BOOLEAN DEFAULT FALSE,
    is_face_verified BOOLEAN DEFAULT FALSE,
    face_verification_data JSONB,

    -- Account Status
    is_active BOOLEAN DEFAULT TRUE,
    is_banned BOOLEAN DEFAULT FALSE,
    last_active_at TIMESTAMP,

    -- Timestamps
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),

    -- Indexes
    CONSTRAINT valid_email CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$')
);

CREATE INDEX idx_users_location ON users(location_city, location_state);
CREATE INDEX idx_users_active ON users(is_active, last_active_at);
CREATE INDEX idx_users_email ON users(email);
```

#### User Preferences Table
```sql
CREATE TABLE user_preferences (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,

    -- Personal Values (multi-select stored as JSONB array)
    values JSONB NOT NULL DEFAULT '[]',
    -- Examples: ["faith", "service", "family", "growth", "community", "missions"]

    -- Matching Preferences
    preferred_age_min INTEGER DEFAULT 18,
    preferred_age_max INTEGER DEFAULT 35,
    preferred_gender VARCHAR(20),
    max_distance_km INTEGER DEFAULT 50,

    -- Filters
    must_be_face_verified BOOLEAN DEFAULT FALSE,
    preferred_church_involvement VARCHAR(50)[],

    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),

    UNIQUE(user_id)
);
```

#### Interests Table (Master List)
```sql
CREATE TABLE interests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) UNIQUE NOT NULL,
    category VARCHAR(50) NOT NULL,
    icon VARCHAR(50),
    created_at TIMESTAMP DEFAULT NOW()
);

-- Pre-populate with interests
INSERT INTO interests (name, category) VALUES
    ('Reading', 'hobbies'),
    ('Hiking', 'outdoor'),
    ('Worship Music', 'music'),
    ('Volunteering', 'service'),
    ('Bible Study', 'faith'),
    ('Missions', 'faith'),
    ('Cooking', 'hobbies'),
    ('Photography', 'creative'),
    ('Sports', 'fitness'),
    ('Prayer', 'faith');
```

#### User Interests (Junction Table)
```sql
CREATE TABLE user_interests (
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    interest_id UUID NOT NULL REFERENCES interests(id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT NOW(),

    PRIMARY KEY (user_id, interest_id)
);

CREATE INDEX idx_user_interests_user ON user_interests(user_id);
CREATE INDEX idx_user_interests_interest ON user_interests(interest_id);
```

#### Matches Table
```sql
CREATE TABLE matches (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user1_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    user2_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,

    -- Match Status
    status VARCHAR(20) NOT NULL DEFAULT 'pending'
        CHECK (status IN ('pending', 'matched', 'unmatched', 'blocked')),

    -- Who liked whom
    user1_liked BOOLEAN DEFAULT FALSE,
    user2_liked BOOLEAN DEFAULT FALSE,

    -- Compatibility Score
    compatibility_score INTEGER CHECK (compatibility_score >= 0 AND compatibility_score <= 100),

    -- Matching Factors (for transparency)
    match_factors JSONB, -- {"shared_interests": 5, "faith_alignment": 8, "values": 7}

    -- Timestamps
    matched_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),

    -- Constraints
    CONSTRAINT different_users CHECK (user1_id != user2_id),
    CONSTRAINT unique_match UNIQUE (user1_id, user2_id)
);

CREATE INDEX idx_matches_user1 ON matches(user1_id, status);
CREATE INDEX idx_matches_user2 ON matches(user2_id, status);
CREATE INDEX idx_matches_status ON matches(status, matched_at);
```

#### Messages Table
```sql
CREATE TABLE messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    match_id UUID NOT NULL REFERENCES matches(id) ON DELETE CASCADE,
    sender_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    receiver_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,

    -- Message Content
    content TEXT NOT NULL,
    message_type VARCHAR(20) DEFAULT 'text' CHECK (message_type IN ('text', 'image', 'system')),

    -- Status
    is_read BOOLEAN DEFAULT FALSE,
    read_at TIMESTAMP,
    is_deleted BOOLEAN DEFAULT FALSE,

    -- Timestamps
    created_at TIMESTAMP DEFAULT NOW(),

    -- Safety
    is_flagged BOOLEAN DEFAULT FALSE,
    flag_reason VARCHAR(255)
);

CREATE INDEX idx_messages_match ON messages(match_id, created_at DESC);
CREATE INDEX idx_messages_sender ON messages(sender_id);
CREATE INDEX idx_messages_receiver ON messages(receiver_id, is_read);
```

#### Events Table
```sql
CREATE TABLE events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    -- Event Details
    title VARCHAR(255) NOT NULL,
    description TEXT,
    event_type VARCHAR(50) NOT NULL
        CHECK (event_type IN ('bible_study', 'worship', 'volunteering', 'social', 'prayer', 'mission')),

    -- Location
    location_name VARCHAR(255),
    location_address TEXT,
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    is_online BOOLEAN DEFAULT FALSE,
    online_link VARCHAR(500),

    -- Timing
    start_time TIMESTAMP NOT NULL,
    end_time TIMESTAMP,

    -- Capacity
    max_participants INTEGER,
    current_participants INTEGER DEFAULT 0,

    -- Organizer
    organizer_id UUID REFERENCES users(id) ON DELETE SET NULL,

    -- Status
    status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'cancelled', 'completed')),

    -- Media
    image_url VARCHAR(500),

    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_events_type ON events(event_type, status);
CREATE INDEX idx_events_time ON events(start_time);
```

#### Event Participants Table
```sql
CREATE TABLE event_participants (
    event_id UUID NOT NULL REFERENCES events(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,

    status VARCHAR(20) DEFAULT 'going' CHECK (status IN ('going', 'interested', 'cancelled')),
    joined_at TIMESTAMP DEFAULT NOW(),

    PRIMARY KEY (event_id, user_id)
);

CREATE INDEX idx_event_participants_user ON event_participants(user_id);
```

#### Reports Table (Safety)
```sql
CREATE TABLE reports (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    reporter_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    reported_user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    reported_message_id UUID REFERENCES messages(id) ON DELETE CASCADE,

    reason VARCHAR(50) NOT NULL CHECK (reason IN ('inappropriate', 'harassment', 'spam', 'fake', 'other')),
    description TEXT,

    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'reviewed', 'resolved', 'dismissed')),

    created_at TIMESTAMP DEFAULT NOW(),
    resolved_at TIMESTAMP
);

CREATE INDEX idx_reports_status ON reports(status);
```

#### Blocked Users Table
```sql
CREATE TABLE blocked_users (
    blocker_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    blocked_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,

    reason VARCHAR(255),
    created_at TIMESTAMP DEFAULT NOW(),

    PRIMARY KEY (blocker_id, blocked_id),
    CONSTRAINT cannot_block_self CHECK (blocker_id != blocked_id)
);

CREATE INDEX idx_blocked_blocker ON blocked_users(blocker_id);
CREATE INDEX idx_blocked_blocked ON blocked_users(blocked_id);
```

---

## Backend API Specification

### Base URL
- Development: `http://localhost:8080/api/`
- Production: `https://api.faithspark.com/api/`

### Authentication
All authenticated endpoints require JWT token in header:
```
Authorization: Bearer <token>
```

---

### Auth Endpoints

#### POST /auth/register
Register a new user account.

**Request:**
```json
{
  "email": "john@example.com",
  "password": "SecurePass123!",
  "firstName": "John",
  "age": 25,
  "gender": "male",
  "locationCity": "Austin",
  "locationState": "TX"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Registration successful. Please verify your email.",
  "data": {
    "userId": "uuid",
    "email": "john@example.com",
    "isEmailVerified": false
  }
}
```

#### POST /auth/login
Login with email and password.

**Request:**
```json
{
  "email": "john@example.com",
  "password": "SecurePass123!"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "refresh_token_here",
    "user": {
      "id": "uuid",
      "email": "john@example.com",
      "firstName": "John",
      "profileImageUrl": "https://...",
      "isEmailVerified": true,
      "isFaceVerified": false
    }
  }
}
```

#### POST /auth/verify-email
Verify email with token sent to user's email.

**Request:**
```json
{
  "token": "verification_token_here"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Email verified successfully"
}
```

#### POST /auth/facial-verification
Upload facial image for verification.

**Request:** `multipart/form-data`
```
image: <file>
userId: uuid
```

**Response (200):**
```json
{
  "success": true,
  "message": "Face verified successfully",
  "data": {
    "isFaceVerified": true,
    "verifiedAt": "2025-01-15T10:30:00Z"
  }
}
```

#### POST /auth/refresh-token
Refresh access token.

**Request:**
```json
{
  "refreshToken": "refresh_token_here"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "token": "new_access_token",
    "refreshToken": "new_refresh_token"
  }
}
```

---

### User Endpoints

#### GET /users/profile
Get current user's profile.

**Headers:** `Authorization: Bearer <token>`

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "email": "john@example.com",
    "firstName": "John",
    "age": 25,
    "gender": "male",
    "location": {
      "city": "Austin",
      "state": "TX"
    },
    "denomination": "Non-denominational",
    "churchInvolvement": "active",
    "bio": "Faith-driven believer seeking meaningful connections",
    "profileImageUrl": "https://...",
    "additionalImages": ["https://...", "https://..."],
    "relationshipIntention": "serious_relationship",
    "idealFirstDate": "coffee",
    "interests": [
      { "id": "uuid", "name": "Bible Study" },
      { "id": "uuid", "name": "Hiking" }
    ],
    "values": ["faith", "service", "family"],
    "isEmailVerified": true,
    "isFaceVerified": true,
    "lastActiveAt": "2025-01-15T10:30:00Z"
  }
}
```

#### PUT /users/profile
Update user profile.

**Request:**
```json
{
  "firstName": "John",
  "age": 26,
  "bio": "Updated bio",
  "denomination": "Baptist",
  "churchInvolvement": "active",
  "relationshipIntention": "courtship",
  "idealFirstDate": "church_event",
  "interests": ["uuid1", "uuid2", "uuid3"],
  "values": ["faith", "service", "growth"]
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Profile updated successfully",
  "data": { /* updated profile */ }
}
```

#### POST /users/profile/images
Upload profile images.

**Request:** `multipart/form-data`
```
image: <file>
type: "profile" | "additional"
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "imageUrl": "https://s3.amazonaws.com/faithspark/..."
  }
}
```

#### PUT /users/preferences
Update matching preferences.

**Request:**
```json
{
  "preferredAgeMin": 22,
  "preferredAgeMax": 30,
  "preferredGender": "female",
  "maxDistanceKm": 50,
  "mustBeFaceVerified": true,
  "preferredChurchInvolvement": ["active", "occasional"]
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Preferences updated successfully"
}
```

---

### Match Endpoints

#### GET /matches/suggestions
Get suggested matches for current user.

**Query Parameters:**
- `limit` (default: 10)
- `offset` (default: 0)

**Response (200):**
```json
{
  "success": true,
  "data": {
    "matches": [
      {
        "userId": "uuid",
        "firstName": "Sarah",
        "age": 24,
        "profileImageUrl": "https://...",
        "bio": "Faith adventurer",
        "compatibilityScore": 92,
        "matchFactors": {
          "sharedInterests": 5,
          "faithAlignment": 8,
          "sharedValues": 7,
          "locationProximity": 9
        },
        "sharedInterests": [
          { "name": "Bible Study" },
          { "name": "Missions" }
        ],
        "tags": ["Love for God", "Missions"],
        "distance": 12.5
      }
    ],
    "pagination": {
      "total": 45,
      "limit": 10,
      "offset": 0,
      "hasMore": true
    }
  }
}
```

#### POST /matches/like
Like a user.

**Request:**
```json
{
  "likedUserId": "uuid"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "isMatch": true,
    "matchId": "uuid",
    "message": "It's a match!"
  }
}
```

or if not a mutual match yet:
```json
{
  "success": true,
  "data": {
    "isMatch": false,
    "message": "Like sent"
  }
}
```

#### POST /matches/pass
Pass on a user.

**Request:**
```json
{
  "passedUserId": "uuid"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "User passed"
}
```

#### GET /matches/my-matches
Get list of current user's matches.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "matches": [
      {
        "matchId": "uuid",
        "user": {
          "userId": "uuid",
          "firstName": "Sarah",
          "profileImageUrl": "https://...",
          "lastActiveAt": "2025-01-15T09:00:00Z"
        },
        "compatibilityScore": 92,
        "matchedAt": "2025-01-14T15:30:00Z",
        "lastMessage": {
          "content": "Hey! How's your day?",
          "sentAt": "2025-01-15T10:00:00Z",
          "isRead": false
        }
      }
    ]
  }
}
```

#### DELETE /matches/:matchId
Unmatch with a user.

**Response (200):**
```json
{
  "success": true,
  "message": "Match removed successfully"
}
```

---

### Message Endpoints

#### GET /messages/:matchId
Get all messages for a specific match.

**Query Parameters:**
- `limit` (default: 50)
- `before` (timestamp for pagination)

**Response (200):**
```json
{
  "success": true,
  "data": {
    "messages": [
      {
        "id": "uuid",
        "senderId": "uuid",
        "receiverId": "uuid",
        "content": "Hey! How are you?",
        "messageType": "text",
        "isRead": true,
        "readAt": "2025-01-15T10:05:00Z",
        "createdAt": "2025-01-15T10:00:00Z"
      }
    ],
    "pagination": {
      "hasMore": false
    }
  }
}
```

#### POST /messages
Send a message.

**Request:**
```json
{
  "matchId": "uuid",
  "receiverId": "uuid",
  "content": "Hello! Nice to match with you",
  "messageType": "text"
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "messageId": "uuid",
    "createdAt": "2025-01-15T10:30:00Z"
  }
}
```

#### PUT /messages/:messageId/read
Mark message as read.

**Response (200):**
```json
{
  "success": true,
  "message": "Message marked as read"
}
```

#### POST /messages/flag
Flag a message as inappropriate.

**Request:**
```json
{
  "messageId": "uuid",
  "reason": "inappropriate"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Message flagged for review"
}
```

---

### Event Endpoints

#### GET /events
Get list of events.

**Query Parameters:**
- `type` (bible_study, worship, volunteering, etc.)
- `upcoming` (boolean)
- `limit` (default: 20)
- `offset` (default: 0)

**Response (200):**
```json
{
  "success": true,
  "data": {
    "events": [
      {
        "id": "uuid",
        "title": "Youth Worship Night",
        "description": "Join us for an evening of worship",
        "eventType": "worship",
        "location": {
          "name": "Grace Community Church",
          "address": "123 Main St, Austin, TX",
          "isOnline": false
        },
        "startTime": "2025-01-20T19:00:00Z",
        "endTime": "2025-01-20T21:00:00Z",
        "maxParticipants": 50,
        "currentParticipants": 23,
        "imageUrl": "https://...",
        "organizer": {
          "id": "uuid",
          "firstName": "Pastor Mike"
        }
      }
    ],
    "pagination": {
      "total": 15,
      "hasMore": false
    }
  }
}
```

#### GET /events/:id
Get event details.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "title": "Bible Study Group",
    "description": "Weekly Bible study for young adults",
    "eventType": "bible_study",
    "participants": [
      {
        "userId": "uuid",
        "firstName": "John",
        "profileImageUrl": "https://..."
      }
    ],
    // ... other event details
  }
}
```

#### POST /events/join
Join an event.

**Request:**
```json
{
  "eventId": "uuid",
  "status": "going"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Successfully joined event"
}
```

---

### Safety Endpoints

#### POST /safety/report-user
Report a user.

**Request:**
```json
{
  "reportedUserId": "uuid",
  "reason": "inappropriate",
  "description": "Detailed description of the issue"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Report submitted successfully"
}
```

#### POST /safety/block-user
Block a user.

**Request:**
```json
{
  "blockedUserId": "uuid",
  "reason": "Not interested in further communication"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "User blocked successfully"
}
```

#### GET /safety/blocked-users
Get list of blocked users.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "blockedUsers": [
      {
        "userId": "uuid",
        "firstName": "Jane",
        "blockedAt": "2025-01-10T12:00:00Z"
      }
    ]
  }
}
```

#### DELETE /safety/unblock-user/:userId
Unblock a user.

**Response (200):**
```json
{
  "success": true,
  "message": "User unblocked successfully"
}
```

---

### WebSocket Events (Real-time Messaging)

#### Connection
```javascript
// Client connects with JWT token
socket.connect('wss://api.faithspark.com/ws', {
  auth: {
    token: 'jwt_token_here'
  }
});
```

#### Events

**Client → Server:**
- `message:send` - Send a new message
- `typing:start` - User started typing
- `typing:stop` - User stopped typing
- `message:read` - Mark message as read

**Server → Client:**
- `message:new` - New message received
- `message:delivered` - Message delivered confirmation
- `message:read` - Message was read by recipient
- `typing` - Other user is typing
- `match:new` - New match notification

**Example:**
```javascript
// Send message
socket.emit('message:send', {
  matchId: 'uuid',
  receiverId: 'uuid',
  content: 'Hello!'
});

// Receive message
socket.on('message:new', (data) => {
  console.log('New message:', data);
});
```

---

## Frontend Architecture

### Web Application (Next.js)

#### Project Structure
```
faithspark-web/
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── login/
│   │   │   │   └── page.tsx
│   │   │   ├── register/
│   │   │   │   └── page.tsx
│   │   │   └── verify-email/
│   │   │       └── page.tsx
│   │   ├── (onboarding)/
│   │   │   ├── profile-setup/
│   │   │   │   └── page.tsx
│   │   │   ├── interests/
│   │   │   │   └── page.tsx
│   │   │   └── preferences/
│   │   │       └── page.tsx
│   │   ├── (main)/
│   │   │   ├── matches/
│   │   │   │   └── page.tsx
│   │   │   ├── messages/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [matchId]/
│   │   │   │       └── page.tsx
│   │   │   ├── community/
│   │   │   │   └── page.tsx
│   │   │   ├── events/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [eventId]/
│   │   │   │       └── page.tsx
│   │   │   └── profile/
│   │   │       └── page.tsx
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── ui/
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Modal.tsx
│   │   │   └── Avatar.tsx
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   └── BottomNav.tsx
│   │   ├── matches/
│   │   │   ├── MatchCard.tsx
│   │   │   ├── CompatibilityScore.tsx
│   │   │   └── MatchActions.tsx
│   │   ├── messages/
│   │   │   ├── ChatBubble.tsx
│   │   │   ├── ChatInput.tsx
│   │   │   └── ConversationList.tsx
│   │   ├── profile/
│   │   │   ├── ProfileHeader.tsx
│   │   │   ├── InterestTag.tsx
│   │   │   └── ValueBadge.tsx
│   │   └── events/
│   │       ├── EventCard.tsx
│   │       └── EventDetails.tsx
│   ├── lib/
│   │   ├── api/
│   │   │   ├── client.ts
│   │   │   ├── auth.ts
│   │   │   ├── users.ts
│   │   │   ├── matches.ts
│   │   │   └── messages.ts
│   │   ├── hooks/
│   │   │   ├── useAuth.ts
│   │   │   ├── useMatches.ts
│   │   │   ├── useMessages.ts
│   │   │   └── useSocket.ts
│   │   ├── store/
│   │   │   ├── authStore.ts
│   │   │   ├── matchStore.ts
│   │   │   └── messageStore.ts
│   │   ├── utils/
│   │   │   ├── validation.ts
│   │   │   ├── formatting.ts
│   │   │   └── constants.ts
│   │   └── socket/
│   │       └── socketClient.ts
│   ├── styles/
│   │   └── globals.css
│   └── types/
│       ├── user.ts
│       ├── match.ts
│       └── message.ts
├── public/
│   ├── icons/
│   └── images/
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

#### Key Configuration Files

**tailwind.config.js**
```javascript
module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#FFFBEB',
          100: '#FEF3C7',
          200: '#FDE68A',
          300: '#FCD34D',
          400: '#FBBF24',
          500: '#F59E0B', // Main brand color
          600: '#D97706',
          700: '#B45309',
          800: '#92400E',
          900: '#78350F',
        },
        secondary: {
          50: '#FAF5FF',
          100: '#F3E8FF',
          200: '#E9D5FF',
          300: '#D8B4FE',
          400: '#C084FC',
          500: '#A855F7',
          600: '#9333EA',
          700: '#7E22CE',
          800: '#6B21A8',
          900: '#581C87',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
      },
      borderRadius: {
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '20px',
      },
      boxShadow: {
        'soft': '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        'card': '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
      },
    },
  },
  plugins: [],
};
```

**next.config.js**
```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['s3.amazonaws.com', 'faithspark.s3.amazonaws.com'],
  },
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
    NEXT_PUBLIC_WS_URL: process.env.NEXT_PUBLIC_WS_URL,
  },
};

module.exports = nextConfig;
```

**.env.local**
```
NEXT_PUBLIC_API_URL=http://localhost:8080/api/
NEXT_PUBLIC_WS_URL=ws://localhost:8080/ws
```

---

### Mobile Application (React Native)

#### Project Structure
```
faithspark-mobile/
├── src/
│   ├── navigation/
│   │   ├── AppNavigator.tsx
│   │   ├── AuthNavigator.tsx
│   │   └── MainNavigator.tsx
│   ├── screens/
│   │   ├── auth/
│   │   │   ├── LoginScreen.tsx
│   │   │   ├── RegisterScreen.tsx
│   │   │   └── VerificationScreen.tsx
│   │   ├── onboarding/
│   │   │   ├── ProfileSetupScreen.tsx
│   │   │   ├── InterestsScreen.tsx
│   │   │   └── PreferencesScreen.tsx
│   │   ├── matches/
│   │   │   ├── MatchesScreen.tsx
│   │   │   └── MatchDetailScreen.tsx
│   │   ├── messages/
│   │   │   ├── ConversationsScreen.tsx
│   │   │   └── ChatScreen.tsx
│   │   ├── community/
│   │   │   └── CommunityScreen.tsx
│   │   ├── events/
│   │   │   ├── EventsScreen.tsx
│   │   │   └── EventDetailScreen.tsx
│   │   └── profile/
│   │       ├── ProfileScreen.tsx
│   │       └── SettingsScreen.tsx
│   ├── components/
│   │   ├── common/
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Input.tsx
│   │   │   └── Avatar.tsx
│   │   ├── matches/
│   │   │   ├── MatchCard.tsx
│   │   │   └── SwipeableCard.tsx
│   │   ├── messages/
│   │   │   ├── MessageBubble.tsx
│   │   │   └── ChatInput.tsx
│   │   └── events/
│   │       └── EventCard.tsx
│   ├── services/
│   │   ├── api/
│   │   │   ├── client.ts
│   │   │   ├── auth.ts
│   │   │   ├── users.ts
│   │   │   ├── matches.ts
│   │   │   └── messages.ts
│   │   └── socket/
│   │       └── socketService.ts
│   ├── store/
│   │   ├── authStore.ts
│   │   ├── matchStore.ts
│   │   └── messageStore.ts
│   ├── hooks/
│   │   ├── useAuth.ts
│   │   ├── useMatches.ts
│   │   └── useMessages.ts
│   ├── utils/
│   │   ├── validation.ts
│   │   ├── formatting.ts
│   │   └── constants.ts
│   ├── types/
│   │   ├── user.ts
│   │   ├── match.ts
│   │   └── navigation.ts
│   └── theme/
│       ├── colors.ts
│       ├── typography.ts
│       └── spacing.ts
├── assets/
│   ├── fonts/
│   ├── icons/
│   └── images/
├── app.json
├── babel.config.js
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

#### Key Configuration Files

**app.json (Expo)**
```json
{
  "expo": {
    "name": "FaithSpark",
    "slug": "faithspark",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/icon.png",
    "userInterfaceStyle": "light",
    "splash": {
      "image": "./assets/splash.png",
      "resizeMode": "contain",
      "backgroundColor": "#F59E0B"
    },
    "assetBundlePatterns": [
      "**/*"
    ],
    "ios": {
      "supportsTablet": true,
      "bundleIdentifier": "com.faithspark.app"
    },
    "android": {
      "adaptiveIcon": {
        "foregroundImage": "./assets/adaptive-icon.png",
        "backgroundColor": "#F59E0B"
      },
      "package": "com.faithspark.app"
    },
    "plugins": [
      "expo-router"
    ]
  }
}
```

**tailwind.config.js (NativeWind)**
```javascript
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#FFFBEB',
          100: '#FEF3C7',
          500: '#F59E0B',
          600: '#D97706',
        },
        secondary: {
          500: '#A855F7',
          600: '#9333EA',
        },
      },
    },
  },
  plugins: [],
};
```

---

## Development Strategy

### Phase 1: Foundation (Weeks 1-2)

#### Backend Setup
1. **Initialize Spring Boot Project**
   - Create project with Spring Initializr
   - Dependencies: Web, Security, JPA, PostgreSQL, Redis, WebSocket
   - Configure `application.yml` for dev/prod

2. **Database Setup**
   - Install PostgreSQL locally
   - Create database: `faithspark_dev`
   - Run schema creation scripts
   - Create seed data for interests

3. **Core Models & Repositories**
   - Implement User entity and repository
   - Implement Match entity and repository
   - Implement Message entity and repository
   - Basic CRUD operations

4. **Authentication System**
   - JWT token generation/validation
   - Spring Security configuration
   - User registration endpoint
   - Login endpoint
   - Email verification (using third-party service like SendGrid)

#### Web Frontend Setup
1. **Initialize Next.js Project**
   ```bash
   npx create-next-app@latest faithspark-web --typescript --tailwind --app
   ```

2. **Install Dependencies**
   ```bash
   npm install axios zustand react-query socket.io-client
   npm install @radix-ui/react-dialog @radix-ui/react-dropdown-menu
   ```

3. **Setup Design System**
   - Configure Tailwind with custom colors
   - Create base UI components (Button, Input, Card)
   - Setup global styles

4. **Authentication Flow**
   - Login page
   - Registration page
   - Email verification page
   - Protected route wrapper

#### Mobile Frontend Setup
1. **Initialize React Native Project**
   ```bash
   npx create-expo-app faithspark-mobile --template
   ```

2. **Install Dependencies**
   ```bash
   npx expo install axios zustand @tanstack/react-query
   npx expo install react-native-gesture-handler react-native-reanimated
   npm install nativewind
   ```

3. **Setup Navigation**
   - Install React Navigation
   - Create auth and main navigators
   - Setup tab navigation

4. **Authentication Screens**
   - Login screen
   - Registration screen
   - Verification screen

### Phase 2: Core Features (Weeks 3-5)

#### Backend Development
1. **User Profile Management**
   - Profile CRUD endpoints
   - Image upload to S3
   - Preferences management
   - Interests management

2. **Matching Algorithm**
   - Implement compatibility scoring
   - Consider:
     - Shared interests (weight: 30%)
     - Values alignment (weight: 25%)
     - Faith alignment (weight: 25%)
     - Location proximity (weight: 10%)
     - Relationship intention match (weight: 10%)
   - Create match suggestions endpoint
   - Like/pass functionality

3. **Messaging System**
   - WebSocket configuration
   - Message sending/receiving
   - Real-time notifications
   - Message history

#### Web Development
1. **Onboarding Flow**
   - Profile setup wizard
   - Multi-step form
   - Image upload
   - Interest selection
   - Preferences configuration

2. **Match Discovery**
   - Match card component
   - Swipeable interface (using react-spring)
   - Like/pass actions
   - Match notification modal

3. **Messaging Interface**
   - Conversation list
   - Chat interface
   - Real-time message updates
   - Typing indicators

#### Mobile Development
1. **Onboarding Screens**
   - Profile setup flow
   - Camera integration for photos
   - Interest selection UI
   - Preferences screen

2. **Match Screen**
   - Swipeable card stack
   - Gesture handling
   - Animations
   - Match modal

3. **Chat Screen**
   - Message list
   - Input with emoji support
   - Real-time updates
   - Push notifications setup

### Phase 3: Community Features (Weeks 6-7)

#### Backend
1. **Event System**
   - Event CRUD operations
   - Event participation
   - Event search/filtering
   - Location-based queries

2. **Safety Features**
   - Report system
   - Block functionality
   - Moderation dashboard (basic)

#### Frontend (Web & Mobile)
1. **Events Section**
   - Event listing
   - Event details
   - RSVP functionality
   - Filter by type/location

2. **Scripture/Inspiration**
   - Daily verse display
   - Inspirational quotes
   - Calm, peaceful design

3. **Safety Features**
   - Report user flow
   - Block user option
   - Safety guidelines page

### Phase 4: Polish & Testing (Week 8)

1. **Testing**
   - Unit tests (backend services)
   - Integration tests (API endpoints)
   - E2E tests (critical user flows)
   - Manual testing on multiple devices

2. **Performance Optimization**
   - Database query optimization
   - API response caching
   - Image optimization
   - Lazy loading

3. **Security Audit**
   - SQL injection prevention
   - XSS protection
   - CSRF tokens
   - Rate limiting
   - Input validation

4. **UI/UX Refinement**
   - Consistent spacing
   - Loading states
   - Error handling
   - Empty states
   - Accessibility improvements

### Build Order

**Recommended sequence:**

1. **Start with Backend**
   - Complete database schema
   - Implement authentication
   - Build core APIs (users, matches)
   - Test with Postman/Insomnia

2. **Web App (Parallel to Backend)**
   - Build while backend is in development
   - Use mock data initially
   - Connect to real API as endpoints complete

3. **Mobile App (After Web MVP)**
   - Leverage learnings from web
   - Reuse component logic
   - Share TypeScript types

**Why this order?**
- Backend provides foundation for both frontends
- Web is easier to debug and test
- Mobile can reuse web's API integration patterns
- Can launch web first, mobile later

---

## Security & Privacy

### Authentication Security

1. **Password Requirements**
   - Minimum 8 characters
   - Must include uppercase, lowercase, number, special character
   - Hashed with BCrypt (strength 12)

2. **JWT Tokens**
   - Access token expiry: 15 minutes
   - Refresh token expiry: 7 days
   - Stored securely (httpOnly cookies for web)

3. **Rate Limiting**
   - Login attempts: 5 per 15 minutes
   - API calls: 100 per minute per user
   - Registration: 3 per hour per IP

### Data Privacy

1. **User Data**
   - Only first name visible to others
   - Email never shared
   - Location shown as city/state only
   - Precise coordinates used only for distance calculation

2. **Image Storage**
   - All images on private S3 bucket
   - Signed URLs with expiration
   - NSFW content detection (AWS Rekognition)

3. **GDPR Compliance**
   - User data export functionality
   - Account deletion (hard delete)
   - Privacy policy agreement on signup
   - Cookie consent banner

### Safety Features

1. **Facial Verification**
   - Prevents fake profiles
   - Uses AWS Rekognition
   - Stored hash only, not image

2. **Reporting System**
   - Report users for inappropriate behavior
   - Report messages
   - Automated flagging keywords

3. **Blocking**
   - Block user prevents all contact
   - Hidden from match suggestions
   - Cannot message

4. **Community Guidelines**
   - Respect and kindness required
   - No explicit content
   - Faith-centered interactions
   - No harassment or hate speech

---

## Deployment Guide

### Backend Deployment (Spring Boot)

#### Development Environment
```bash
# Run locally
./mvnw spring-boot:run -Dspring-boot.run.profiles=dev
```

#### Production Deployment (AWS)

**Option 1: Elastic Beanstalk**
```bash
# Package application
./mvnw clean package

# Deploy to EB
eb init -p java-17 faithspark-api
eb create faithspark-prod
eb deploy
```

**Option 2: Docker + ECS**
```dockerfile
# Dockerfile
FROM openjdk:17-jdk-alpine
WORKDIR /app
COPY target/faithspark-0.0.1-SNAPSHOT.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
```

```bash
# Build and push
docker build -t faithspark-api .
docker tag faithspark-api:latest <aws-account>.dkr.ecr.us-east-1.amazonaws.com/faithspark-api:latest
docker push <aws-account>.dkr.ecr.us-east-1.amazonaws.com/faithspark-api:latest
```

**Database (RDS PostgreSQL)**
- Instance type: db.t3.medium (production)
- Multi-AZ deployment
- Automated backups enabled
- Encryption at rest

**Redis (ElastiCache)**
- Node type: cache.t3.micro (start)
- Cluster mode disabled
- Auto failover enabled

### Web Deployment (Next.js)

**Vercel (Recommended)**
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

**Environment Variables**
```
NEXT_PUBLIC_API_URL=https://api.faithspark.com/api/
NEXT_PUBLIC_WS_URL=wss://api.faithspark.com/ws
```

**Alternative: AWS Amplify**
- Connect GitHub repository
- Auto-deploy on push to main
- Environment variables in console

### Mobile Deployment (React Native)

#### iOS (App Store)
```bash
# Build
eas build --platform ios --profile production

# Submit
eas submit --platform ios
```

**Requirements:**
- Apple Developer account ($99/year)
- App icons and screenshots
- Privacy policy URL
- App Store description

#### Android (Google Play)
```bash
# Build
eas build --platform android --profile production

# Submit
eas submit --platform android
```

**Requirements:**
- Google Play Developer account ($25 one-time)
- App icons and screenshots
- Privacy policy
- Content rating questionnaire

---

## Matching Algorithm Implementation

### Compatibility Score Calculation

```java
public class MatchingAlgorithm {

    public int calculateCompatibilityScore(User user1, User user2,
                                          UserPreference pref1,
                                          List<Interest> interests1,
                                          List<Interest> interests2) {

        double score = 0.0;

        // 1. Shared Interests (30%)
        double interestScore = calculateInterestScore(interests1, interests2);
        score += interestScore * 0.30;

        // 2. Values Alignment (25%)
        double valuesScore = calculateValuesScore(pref1.getValues(),
                                                  user2.getPreferences().getValues());
        score += valuesScore * 0.25;

        // 3. Faith Alignment (25%)
        double faithScore = calculateFaithScore(user1, user2);
        score += faithScore * 0.25;

        // 4. Location Proximity (10%)
        double locationScore = calculateLocationScore(user1, user2, pref1.getMaxDistanceKm());
        score += locationScore * 0.10;

        // 5. Relationship Intention Match (10%)
        double intentionScore = calculateIntentionScore(user1.getRelationshipIntention(),
                                                       user2.getRelationshipIntention());
        score += intentionScore * 0.10;

        return (int) Math.round(score * 100);
    }

    private double calculateInterestScore(List<Interest> interests1,
                                         List<Interest> interests2) {
        Set<UUID> set1 = interests1.stream()
                                   .map(Interest::getId)
                                   .collect(Collectors.toSet());
        Set<UUID> set2 = interests2.stream()
                                   .map(Interest::getId)
                                   .collect(Collectors.toSet());

        Set<UUID> intersection = new HashSet<>(set1);
        intersection.retainAll(set2);

        Set<UUID> union = new HashSet<>(set1);
        union.addAll(set2);

        return union.isEmpty() ? 0.0 : (double) intersection.size() / union.size();
    }

    private double calculateValuesScore(List<String> values1, List<String> values2) {
        Set<String> set1 = new HashSet<>(values1);
        Set<String> set2 = new HashSet<>(values2);

        Set<String> intersection = new HashSet<>(set1);
        intersection.retainAll(set2);

        Set<String> union = new HashSet<>(set1);
        union.addAll(set2);

        return union.isEmpty() ? 0.0 : (double) intersection.size() / union.size();
    }

    private double calculateFaithScore(User user1, User user2) {
        double score = 0.0;

        // Church involvement match
        if (user1.getChurchInvolvement().equals(user2.getChurchInvolvement())) {
            score += 0.5;
        } else if (areCompatibleInvolvement(user1.getChurchInvolvement(),
                                           user2.getChurchInvolvement())) {
            score += 0.3;
        }

        // Denomination match (if both specified)
        if (user1.getDenomination() != null && user2.getDenomination() != null) {
            if (user1.getDenomination().equals(user2.getDenomination())) {
                score += 0.5;
            }
        } else {
            score += 0.25; // Neutral if not specified
        }

        return score;
    }

    private double calculateLocationScore(User user1, User user2, int maxDistanceKm) {
        double distance = calculateDistance(user1.getLatitude(), user1.getLongitude(),
                                           user2.getLatitude(), user2.getLongitude());

        if (distance <= maxDistanceKm) {
            return 1.0 - (distance / maxDistanceKm);
        }
        return 0.0;
    }

    private double calculateIntentionScore(String intention1, String intention2) {
        if (intention1.equals(intention2)) {
            return 1.0;
        }

        // Compatible intentions
        if ((intention1.equals("courtship") && intention2.equals("serious_relationship")) ||
            (intention1.equals("serious_relationship") && intention2.equals("courtship"))) {
            return 0.7;
        }

        return 0.0;
    }
}
```

---

## API Response Format Standards

All API responses follow this structure:

**Success Response:**
```json
{
  "success": true,
  "data": { /* response data */ },
  "message": "Optional success message"
}
```

**Error Response:**
```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable error message",
    "details": { /* optional error details */ }
  },
  "timestamp": "2025-01-15T10:30:00Z"
}
```

**Pagination Format:**
```json
{
  "success": true,
  "data": {
    "items": [ /* array of items */ ],
    "pagination": {
      "total": 100,
      "page": 1,
      "limit": 20,
      "totalPages": 5,
      "hasMore": true
    }
  }
}
```

---

## Testing Strategy

### Backend Testing

**Unit Tests**
```java
@SpringBootTest
class MatchServiceTest {

    @Autowired
    private MatchService matchService;

    @Test
    void testCompatibilityScoreCalculation() {
        User user1 = createTestUser1();
        User user2 = createTestUser2();

        int score = matchService.calculateCompatibility(user1, user2);

        assertTrue(score >= 0 && score <= 100);
    }
}
```

**Integration Tests**
```java
@SpringBootTest
@AutoConfigureMockMvc
class AuthControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void testUserRegistration() throws Exception {
        mockMvc.perform(post("/api/auth/register")
                .contentType(MediaType.APPLICATION_JSON)
                .content(/* JSON payload */))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.success").value(true));
    }
}
```

### Frontend Testing

**Component Tests (React Testing Library)**
```typescript
import { render, screen } from '@testing-library/react';
import MatchCard from '@/components/matches/MatchCard';

test('renders match card with user info', () => {
  const mockMatch = {
    firstName: 'Sarah',
    age: 24,
    compatibilityScore: 92
  };

  render(<MatchCard match={mockMatch} />);

  expect(screen.getByText('Sarah, 24')).toBeInTheDocument();
  expect(screen.getByText('92%')).toBeInTheDocument();
});
```

---

## Performance Optimization

### Backend
- Database indexing on frequently queried columns
- Redis caching for user sessions and match suggestions
- Pagination for list endpoints
- Lazy loading for entity relationships
- Connection pooling for database

### Frontend
- Image optimization (Next.js Image component)
- Code splitting by route
- React Query for data caching
- Virtualized lists for long scrolls
- Debouncing for search inputs

### Mobile
- Image caching with expo-image
- Lazy loading of screens
- Memoization of expensive calculations
- FlatList with proper optimization
- Minimize re-renders with React.memo

---

## Monitoring & Analytics

### Backend Monitoring
- **Spring Boot Actuator** for health checks
- **CloudWatch** for logs and metrics
- **Sentry** for error tracking
- **New Relic** or **Datadog** for APM

### Frontend Analytics
- **Google Analytics 4** for user behavior
- **Mixpanel** for event tracking
- **Sentry** for error tracking
- Custom events:
  - User registration
  - Profile completion
  - Match actions (like/pass)
  - Message sent
  - Event RSVP

---

## Future Enhancements

### Phase 2 Features
1. **Video profiles** - Short introduction videos
2. **Voice messages** - Audio messages in chat
3. **Advanced filters** - Premium feature for detailed filtering
4. **Ice breakers** - Conversation starters
5. **Match insights** - Why you matched
6. **Prayer requests** - Community prayer wall
7. **Devotionals** - Daily content
8. **Group chats** - For event participants

### Monetization (Future)
1. **Premium Membership**
   - Advanced filters
   - See who liked you
   - Unlimited likes
   - Read receipts
   - Boost profile

2. **Event Promotion**
   - Churches can promote events
   - Featured placement

3. **Donations**
   - Optional donations to support platform
   - Charitable giving integration

---

## Support & Documentation

### User Documentation
- Getting Started Guide
- Profile Setup Best Practices
- Safety Tips
- Community Guidelines
- FAQ

### Developer Documentation
- API Documentation (Swagger/OpenAPI)
- Setup Instructions
- Contributing Guidelines
- Code Style Guide
- Architecture Decision Records

---

## Conclusion

This comprehensive guide provides everything needed to build FaithSpark from scratch. The architecture is designed to be:

- **Scalable** - Can grow from hundreds to millions of users
- **Maintainable** - Clean code structure and documentation
- **Secure** - Multiple layers of security and privacy
- **User-friendly** - Premium, calm, intentional design
- **Faith-centered** - Core mission embedded in every feature

**Next Steps:**
1. Review and approve this documentation
2. Set up development environment
3. Begin Phase 1 implementation
4. Regular check-ins and iterations

**Estimated Timeline:** 8-10 weeks for MVP
**Team Recommendation:** 1 backend dev, 1 frontend dev, 1 designer (can be same person for frontend+design)

---

*Last Updated: January 15, 2025*
*Version: 1.0*
