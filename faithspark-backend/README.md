# FaithSpark Backend API

Spring Boot backend for FaithSpark - A Christian youth connection platform.

## Prerequisites

- **Java 17 or higher**
- **Maven 3.6+**
- **PostgreSQL 15+**
- **Redis** (optional for development, required for production)
- **IDE**: IntelliJ IDEA, VS Code, or Eclipse

## Getting Started

### 1. Clone and Navigate
```bash
cd faithspark-backend
```

### 2. Database Setup

#### Install PostgreSQL
- **Windows**: Download from [postgresql.org](https://www.postgresql.org/download/)
- **Mac**: `brew install postgresql@15`
- **Linux**: `sudo apt-get install postgresql-15`

#### Create Database
```bash
# Start PostgreSQL service
# Windows: Start from Services or pgAdmin
# Mac: brew services start postgresql@15
# Linux: sudo service postgresql start

# Connect to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE faithspark_dev;

# Create user (optional)
CREATE USER faithspark WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE faithspark_dev TO faithspark;

# Exit
\q
```

### 3. Configuration

Create a `.env` file or set environment variables:

```bash
# Database
DB_USERNAME=postgres
DB_PASSWORD=your_password

# JWT Secret (use a strong random string in production)
JWT_SECRET=your-super-secret-jwt-key-minimum-256-bits-for-hs256-algorithm

# Email (optional for development)
MAIL_USERNAME=your-email@gmail.com
MAIL_PASSWORD=your-app-password

# AWS (optional for development)
AWS_S3_BUCKET=faithspark-dev-images
AWS_ACCESS_KEY=your-access-key
AWS_SECRET_KEY=your-secret-key
AWS_REGION=us-east-1
```

Or update `src/main/resources/application-dev.yml` directly.

### 4. Build and Run

#### Using Maven
```bash
# Install dependencies
./mvnw clean install

# Run application (dev profile)
./mvnw spring-boot:run

# Or specify profile explicitly
./mvnw spring-boot:run -Dspring-boot.run.profiles=dev
```

#### Using IDE
1. Open project in IntelliJ IDEA
2. Wait for Maven to download dependencies
3. Run `FaithSparkApplication.java`
4. Set active profile to `dev` in Run Configuration

The API will start on `http://localhost:8080`

### 5. Verify Installation

Check health endpoint:
```bash
curl http://localhost:8080/actuator/health
```

Expected response:
```json
{
  "status": "UP"
}
```

## Project Structure

```
faithspark-backend/
├── src/main/java/com/faithspark/
│   ├── FaithSparkApplication.java       # Main entry point
│   ├── config/                           # Configuration classes
│   ├── controller/                       # REST API controllers
│   ├── service/                          # Business logic
│   ├── repository/                       # Data access layer
│   ├── model/                            # JPA entities
│   ├── dto/                              # Data Transfer Objects
│   │   ├── request/                      # API request DTOs
│   │   └── response/                     # API response DTOs
│   ├── security/                         # Security & JWT
│   ├── exception/                        # Exception handling
│   └── util/                             # Utility classes
├── src/main/resources/
│   ├── application.yml                   # Base configuration
│   ├── application-dev.yml               # Development config
│   └── application-prod.yml              # Production config
├── src/test/                             # Test files
└── pom.xml                               # Maven dependencies
```

## Database Schema

The application uses JPA with Hibernate to auto-create tables on startup (in dev mode).

Main tables:
- `users` - User profiles
- `user_preferences` - Matching preferences
- `interests` - Master interest list
- `user_interests` - User-interest relationships
- `matches` - User matches
- `messages` - Chat messages
- `events` - Community events
- `event_participants` - Event participation
- `reports` - User/content reports
- `blocked_users` - Blocked relationships

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login
- `POST /api/auth/verify-email` - Verify email
- `POST /api/auth/refresh-token` - Refresh access token

### Users
- `GET /api/users/profile` - Get current user profile
- `PUT /api/users/profile` - Update profile
- `POST /api/users/profile/images` - Upload images
- `PUT /api/users/preferences` - Update preferences

### Matches
- `GET /api/matches/suggestions` - Get match suggestions
- `POST /api/matches/like` - Like a user
- `POST /api/matches/pass` - Pass on a user
- `GET /api/matches/my-matches` - Get user's matches
- `DELETE /api/matches/:id` - Unmatch

### Messages
- `GET /api/messages/:matchId` - Get messages for a match
- `POST /api/messages` - Send message
- `PUT /api/messages/:id/read` - Mark as read

### Events
- `GET /api/events` - List events
- `GET /api/events/:id` - Get event details
- `POST /api/events/join` - Join event

### Safety
- `POST /api/safety/report-user` - Report user
- `POST /api/safety/block-user` - Block user
- `GET /api/safety/blocked-users` - List blocked users

See full API documentation at `/api-docs` (Swagger UI) when running.

## Testing

```bash
# Run all tests
./mvnw test

# Run specific test class
./mvnw test -Dtest=AuthControllerTest

# Run with coverage
./mvnw test jacoco:report
```

## Common Issues

### Port Already in Use
```bash
# Find process using port 8080
lsof -i :8080  # Mac/Linux
netstat -ano | findstr :8080  # Windows

# Kill the process or change server port in application.yml
```

### Database Connection Failed
- Verify PostgreSQL is running
- Check credentials in `application-dev.yml`
- Ensure database `faithspark_dev` exists

### Lombok Not Working
- Install Lombok plugin in your IDE
- Enable annotation processing in IDE settings

## Development Tips

1. **Hot Reload**: Spring Boot DevTools is included for auto-restart
2. **Database GUI**: Use pgAdmin, DBeaver, or DataGrip to view database
3. **API Testing**: Use Postman, Insomnia, or curl
4. **Logging**: Check console for detailed logs (DEBUG level in dev)

## Building for Production

```bash
# Package as JAR
./mvnw clean package -DskipTests

# Run JAR
java -jar target/faithspark-backend-0.0.1-SNAPSHOT.jar --spring.profiles.active=prod
```

## Environment Variables (Production)

```bash
DATABASE_URL=jdbc:postgresql://your-db-host:5432/faithspark_prod
DB_USERNAME=your_username
DB_PASSWORD=your_password
JWT_SECRET=your-production-secret-key
REDIS_HOST=your-redis-host
MAIL_HOST=smtp.yourprovider.com
MAIL_USERNAME=your_email
MAIL_PASSWORD=your_password
AWS_S3_BUCKET=faithspark-prod-images
AWS_ACCESS_KEY=your_key
AWS_SECRET_KEY=your_secret
```

## Next Steps

1. Implement authentication services
2. Build matching algorithm
3. Add WebSocket for real-time messaging
4. Integrate AWS S3 for image uploads
5. Add email verification service
6. Implement facial verification
7. Add comprehensive tests

## Resources

- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [Spring Data JPA](https://spring.io/projects/spring-data-jpa)
- [Spring Security](https://spring.io/projects/spring-security)
- [FaithSpark Full Documentation](../FAITHSPARK_DOCUMENTATION.md)

## Support

For issues or questions, refer to the main [FaithSpark Documentation](../FAITHSPARK_DOCUMENTATION.md).
