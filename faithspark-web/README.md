# FaithSpark Web Application

Next.js web application for FaithSpark - A Christian youth connection platform.

## Prerequisites

- **Node.js 18+**
- **npm, yarn, or pnpm**
- **Backend API** running on `localhost:8080` (or configured URL)

## Getting Started

### 1. Install Dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

### 2. Environment Configuration

Create `.env.local` file in the root:

```bash
NEXT_PUBLIC_API_URL=http://localhost:8080/api/
NEXT_PUBLIC_WS_URL=ws://localhost:8080/ws
```

### 3. Run Development Server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
faithspark-web/
├── src/
│   ├── app/                      # Next.js app router
│   │   ├── (auth)/              # Authentication pages
│   │   │   ├── login/
│   │   │   └── register/
│   │   ├── (main)/              # Main app pages
│   │   │   ├── matches/
│   │   │   ├── messages/
│   │   │   ├── community/
│   │   │   ├── events/
│   │   │   └── profile/
│   │   ├── layout.tsx           # Root layout
│   │   ├── page.tsx             # Landing page
│   │   └── globals.css          # Global styles
│   ├── components/              # Reusable components
│   │   ├── ui/                  # Base UI components
│   │   ├── layout/              # Layout components
│   │   ├── matches/             # Match-related components
│   │   ├── messages/            # Message components
│   │   └── events/              # Event components
│   ├── lib/                     # Utility libraries
│   │   ├── api/                 # API clients
│   │   ├── hooks/               # Custom React hooks
│   │   ├── store/               # State management
│   │   └── utils.ts             # Utility functions
│   └── types/                   # TypeScript types
├── public/                      # Static assets
├── tailwind.config.ts           # Tailwind configuration
├── next.config.js               # Next.js configuration
└── package.json                 # Dependencies
```

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI
- **State Management**: Zustand
- **Data Fetching**: React Query
- **API Client**: Axios
- **Real-time**: Socket.io Client
- **Forms**: React Hook Form + Zod
- **Icons**: Lucide React

## Design System

### Colors

- **Primary** (Dark Yellow): `#F59E0B` - Main brand color
- **Secondary** (Purple): `#A855F7` - Accent color
- **Neutrals**: Grays for text and backgrounds

### Typography

- **Font Family**: Inter (body), Plus Jakarta Sans (headings)
- **Font Sizes**: `xs` to `5xl`
- **Font Weights**: `normal`, `medium`, `semibold`, `bold`

### Components

- Soft shadows and rounded corners (8-20px)
- Generous whitespace
- Maximum 2 primary actions per screen
- Clean, minimal design

## Key Features

### Authentication
- Email/password login and registration
- Email verification
- Facial verification (future)
- Protected routes

### Matching
- Swipeable match cards
- Compatibility scoring
- Like/pass functionality
- Match notifications

### Messaging
- Real-time chat with Socket.io
- Message history
- Typing indicators
- Read receipts

### Community
- Event listing and details
- RSVP functionality
- Daily scripture/inspiration
- Safety features (report, block)

## Scripts

```bash
# Development
npm run dev          # Start dev server

# Production
npm run build        # Build for production
npm run start        # Start production server

# Linting
npm run lint         # Run ESLint
```

## API Integration

All API calls go through `src/lib/api/client.ts` which:
- Automatically adds authentication tokens
- Handles 401 (unauthorized) errors
- Provides consistent error handling

Example usage:

```typescript
import apiClient from '@/lib/api/client'

// GET request
const response = await apiClient.get('/users/profile')

// POST request
const response = await apiClient.post('/auth/login', {
  email: 'user@example.com',
  password: 'password123'
})
```

## State Management

Using Zustand for global state:

```typescript
// src/lib/store/authStore.ts
import { create } from 'zustand'

interface AuthState {
  user: User | null
  token: string | null
  setAuth: (user: User, token: string) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  setAuth: (user, token) => set({ user, token }),
  logout: () => set({ user: null, token: null }),
}))
```

## Styling Guidelines

### Using Tailwind

```tsx
// Good - using Tailwind utilities
<div className="p-6 bg-white rounded-lg shadow-soft">
  <h2 className="text-2xl font-semibold text-neutral-900">Title</h2>
</div>

// Use cn() utility for conditional classes
import { cn } from '@/lib/utils'

<button className={cn(
  "px-4 py-2 rounded-xl",
  isActive ? "bg-primary-500 text-white" : "bg-neutral-100"
)}>
  Button
</button>
```

## Performance Optimization

1. **Image Optimization** - Use Next.js `<Image>` component
2. **Code Splitting** - Automatic with App Router
3. **React Query Caching** - 1-minute stale time
4. **Lazy Loading** - Use `next/dynamic` for heavy components

## Testing

```bash
# Unit tests (to be added)
npm run test

# E2E tests (to be added)
npm run test:e2e
```

## Building for Production

```bash
# Build
npm run build

# Test production build locally
npm run start
```

## Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### Other Platforms

- **Netlify**: Connect GitHub repo
- **AWS Amplify**: Deploy via console
- **Docker**: Use included Dockerfile (to be added)

## Environment Variables

### Development
- `NEXT_PUBLIC_API_URL` - Backend API URL
- `NEXT_PUBLIC_WS_URL` - WebSocket URL

### Production
Set these in your deployment platform:
- `NEXT_PUBLIC_API_URL=https://api.faithspark.com/api/`
- `NEXT_PUBLIC_WS_URL=wss://api.faithspark.com/ws`

## Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000
lsof -i :3000  # Mac/Linux
netstat -ano | findstr :3000  # Windows
```

### API Connection Failed
- Verify backend is running on port 8080
- Check `NEXT_PUBLIC_API_URL` in `.env.local`
- Check browser console for CORS errors

### Build Errors
```bash
# Clear Next.js cache
rm -rf .next
npm run build
```

## Next Steps

1. Implement authentication pages
2. Build match discovery interface
3. Create messaging UI
4. Add profile management
5. Implement events section
6. Add community features

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Radix UI](https://www.radix-ui.com/)
- [React Query](https://tanstack.com/query)
- [FaithSpark Full Documentation](../FAITHSPARK_DOCUMENTATION.md)

## Support

For issues or questions, refer to the main [FaithSpark Documentation](../FAITHSPARK_DOCUMENTATION.md).
