# FaithSpark - Quick Start Guide

Get FaithSpark running in minutes!

## Prerequisites

### Required
- ✅ **Node.js 18+** - [Download](https://nodejs.org/)
- ✅ **Java 17+** - [Download](https://adoptium.net/)
- ✅ **PostgreSQL 15+** - [Download](https://www.postgresql.org/download/)

### Optional (for mobile development)
- **Expo Go app** - Install from App Store or Google Play
- **iOS Simulator** (Mac only) - Xcode required
- **Android Studio** - For Android emulator

---

## 1. Database Setup (One-time)

### Install PostgreSQL
**Windows:**
- Download from [postgresql.org](https://www.postgresql.org/download/windows/)
- Run installer (default settings OK)
- Remember your password!

**Mac:**
```bash
brew install postgresql@15
brew services start postgresql@15
```

**Linux:**
```bash
sudo apt-get install postgresql-15
sudo service postgresql start
```

### Create Database
```bash
# Connect to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE faithspark_dev;

# Exit
\q
```

---

## 2. Start the Backend (Spring Boot)

```bash
# Navigate to backend
cd faithspark-backend

# Update application-dev.yml with your PostgreSQL password
# File: src/main/resources/application-dev.yml
# Change: password: postgres  (to your password)

# NOTE: Don't compile/run yet - ask user first
# When ready to compile, run:
# ./mvnw spring-boot:run
```

**API will be at:** `http://localhost:8080`

---

## 3. Start the Web App (Next.js)

**New Terminal:**

```bash
# Navigate to web project
cd faithspark-web

# Install dependencies (first time only)
npm install

# Start development server
npm run dev
```

**Web app opens at:** `http://localhost:3000`

### Available Pages
- `/` - Landing page
- `/login` - Login page
- `/register` - Registration page (2-step wizard)

---

## 4. Start the Mobile App (React Native)

**New Terminal:**

```bash
# Navigate to mobile project
cd faithspark-mobile

# Install dependencies (first time only)
npm install

# Start Expo
npm start
```

### Run on Device/Simulator

After `npm start`:

**Physical Device (Recommended for testing):**
1. Install **Expo Go** app from App Store/Google Play
2. Scan the QR code with your camera (iOS) or in Expo Go (Android)

**iOS Simulator (Mac only):**
- Press `i` in terminal

**Android Emulator:**
- Press `a` in terminal
- (Requires Android Studio installed)

---

## 🎯 What You'll See

### Web (localhost:3000)
1. **Landing Page** - Hero section with features
2. **Login** - Email/password login form
3. **Registration** - 2-step account creation

### Mobile (Expo)
1. **Welcome Screen** - Same design as web
2. **Login Screen** - Keyboard-aware form
3. **Registration Screen** - 2-step wizard with pickers

---

## 🐛 Common Issues & Fixes

### Backend

**Issue:** Port 8080 already in use
```bash
# Find process
lsof -i :8080  # Mac/Linux
netstat -ano | findstr :8080  # Windows

# Kill it or change port in application.yml
```

**Issue:** Database connection failed
- Check PostgreSQL is running
- Verify database name: `faithspark_dev`
- Check password in `application-dev.yml`

**Issue:** Lombok not working in IDE
- Install Lombok plugin
- Enable annotation processing in IDE settings

### Web

**Issue:** Port 3000 already in use
```bash
# Next.js will prompt you to use 3001
# Or kill the process using port 3000
```

**Issue:** Module not found
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Mobile

**Issue:** Metro bundler won't start
```bash
# Clear cache
npm start -- --clear
```

**Issue:** Cannot connect to dev server
- Ensure phone and computer are on same WiFi
- Try tunnel mode: `npm start -- --tunnel`

**Issue:** QR code won't scan
- Use the QR code in the terminal, not the browser
- Make sure Expo Go app is updated

---

## 📱 Testing the Apps

### Registration Flow Test

**Web:**
1. Go to `http://localhost:3000`
2. Click "Get Started"
3. Fill Step 1: Email + Password
4. Click "Continue"
5. Fill Step 2: Name, Age, Gender, Location
6. Click "Create Account"

**Mobile:**
1. Open app in Expo Go
2. Tap "Get Started"
3. Same flow as web
4. Watch for keyboard behavior

### Login Flow Test

**Web:**
1. Go to `/login`
2. Enter email and password
3. Click "Sign In"

**Mobile:**
1. Navigate to Login screen
2. Same flow as web

---

## 🎨 Current Features

### ✅ Working Now
- Landing/Welcome page
- Login page (form validation)
- Registration (2-step wizard)
- Password strength validation
- Age validation (18+)
- Email format validation
- Loading states
- Error messages

### ⏳ Coming Next
- Backend API integration
- Email verification
- Onboarding flow
- Match discovery
- Messaging

---

## 🔧 Development Tools

### Recommended VS Code Extensions
- **ES7+ React/Redux/React-Native** - Code snippets
- **Tailwind CSS IntelliSense** - Auto-complete
- **Prettier** - Code formatting
- **ESLint** - Linting
- **Thunder Client** or **REST Client** - API testing

### Browser DevTools
- React DevTools - Component inspection
- Redux DevTools - State inspection (if needed)

---

## 📚 Useful Commands

### Backend
```bash
./mvnw clean install      # Build project
./mvnw spring-boot:run    # Run application
./mvnw test               # Run tests
```

### Web
```bash
npm run dev      # Development server
npm run build    # Production build
npm run start    # Run production build
npm run lint     # Run ESLint
```

### Mobile
```bash
npm start                 # Start Expo
npm start -- --clear      # Clear cache
npm run android           # Open in Android
npm run ios               # Open in iOS
```

---

## 🚀 Next Steps

1. **Test the current pages** - Try login, registration
2. **Check form validation** - Try invalid inputs
3. **Compare web vs mobile** - Notice matching designs
4. **Review code** - Check the file structure

### When Backend is Ready
1. Compile backend: `./mvnw spring-boot:run`
2. Test API with Thunder Client or Postman
3. Connect frontend to real API
4. Test full registration flow

---

## 📖 Documentation

- **Full Docs:** `FAITHSPARK_DOCUMENTATION.md` (109 pages)
- **Project Overview:** `PROJECT_SUMMARY.md`
- **Progress:** `PROGRESS_SUMMARY.md`
- **Backend:** `faithspark-backend/README.md`
- **Web:** `faithspark-web/README.md`
- **Mobile:** `faithspark-mobile/README.md`

---

## 💬 Need Help?

Check the documentation files above for detailed information on:
- Architecture
- API specifications
- Database schema
- Design system
- Deployment guides

---

**Happy Coding! 🙏✨**

*Built with faith, code, and intentional connections.*
