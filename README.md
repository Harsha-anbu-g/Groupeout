# Groupeout - Connect for Sports

A full-stack social sports activity platform that helps people find and join sports activities in their area.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [API Documentation](#api-documentation)
- [Testing](#testing)
- [Contributing](#contributing)

## ✨ Features

### User Management

- 🔐 Secure authentication with JWT tokens
- 👤 User profiles with bio, city, and sports interests
- 📍 Location-based user matching

### Activity Management

- 🏀 Create sports activities (Basketball, Soccer, Tennis, Cricket, Badminton, Swimming)
- 🔍 Discover activities by sport and city
- ✅ Join/leave activities
- 📊 Activity status tracking (OPEN, FULL, COMPLETED, CANCELLED)
- 👥 View participants and activity creators

### Social Features

- 🎯 Filter activities by sport type and location
- 📱 View your joined and created activities
- 🌟 User profiles with interests and bio

## 🛠 Tech Stack

### Backend

- **Java 21** (LTS) - Upgraded from Java 17
- **Spring Boot 3.2.3** - Web framework
- **Spring Security** - Authentication & Authorization
- **Spring Data JPA** - Data persistence
- **H2 Database** - In-memory database (development)
- **JWT (JJWT 0.12.5)** - Token-based authentication
- **Maven** - Dependency management
- **JUnit 5 & Mockito** - Testing framework

### Frontend

- **React 18** - UI framework
- **React Router** - Navigation
- **Vite** - Build tool & dev server
- **Context API** - State management
- **Modern CSS** - Styling with custom properties

## 🚀 Getting Started

### Prerequisites

- Java 21 or higher
- Node.js 16+ and npm
- Git

### Backend Setup

```bash
# Navigate to backend directory
cd backend

# Run the application (uses Maven Wrapper)
./mvnw spring-boot:run

# Or build and run tests
./mvnw clean install
./mvnw test

# The backend will start on http://localhost:8080
```

### Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Run development server
npm run dev

# The frontend will start on http://localhost:5173
```

### H2 Console (Development)

Access the H2 database console at: `http://localhost:8080/h2-console`

- JDBC URL: `jdbc:h2:mem:groupeout`
- Username: `sa`
- Password: (leave empty)

## 📁 Project Structure

```
Groupeout/
├── backend/                    # Spring Boot backend
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/groupeout/
│   │   │   │   ├── controller/     # REST controllers
│   │   │   │   ├── service/        # Business logic
│   │   │   │   ├── repository/     # Data access
│   │   │   │   ├── model/          # Entity classes
│   │   │   │   ├── dto/            # Data transfer objects
│   │   │   │   ├── security/       # JWT & auth config
│   │   │   │   └── config/         # Configuration classes
│   │   │   └── resources/
│   │   │       └── application.properties
│   │   └── test/                   # Unit & integration tests
│   └── pom.xml                     # Maven dependencies
│
├── frontend/                   # React frontend
│   ├── src/
│   │   ├── components/         # Reusable components
│   │   ├── pages/              # Page components
│   │   ├── context/            # Context providers
│   │   ├── api.js              # API client
│   │   └── App.jsx             # Main app component
│   └── package.json
│
└── skills/                     # Claude AI skills integration
    ├── webapp-testing/         # Playwright testing skill
    ├── frontend-design/        # UI/UX design skill
    ├── doc-coauthoring/        # Documentation skill
    └── ...                     # Other skills
```

## 📡 API Documentation

### Authentication Endpoints

#### Register

```http
POST /api/auth/register
Content-Type: application/json

{
  "fullName": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "city": "New York",
  "bio": "Love sports!",
  "interests": ["BASKETBALL", "SOCCER"]
}
```

#### Login

```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### Activity Endpoints

#### Create Activity

```http
POST /api/activities
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Basketball Game",
  "sport": "BASKETBALL",
  "location": "Central Park",
  "city": "New York",
  "dateTime": "2026-03-01T14:00:00",
  "maxPlayers": 10,
  "description": "Casual pickup game"
}
```

#### Get All Activities

```http
GET /api/activities?sport=BASKETBALL&city=New York
Authorization: Bearer <token>
```

#### Get Activity Details

```http
GET /api/activities/{id}
Authorization: Bearer <token>
```

#### Join Activity

```http
POST /api/activities/{id}/join
Authorization: Bearer <token>
```

#### Leave Activity

```http
POST /api/activities/{id}/leave
Authorization: Bearer <token>
```

#### Get My Activities

```http
GET /api/activities/my
Authorization: Bearer <token>
```

### User Endpoints

#### Get User Profile

```http
GET /api/users/profile
Authorization: Bearer <token>
```

#### Update Profile

```http
PUT /api/users/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "fullName": "John Doe Updated",
  "bio": "Updated bio",
  "city": "Boston",
  "interests": ["TENNIS", "SWIMMING"]
}
```

## 🧪 Testing

### Backend Tests

```bash
cd backend

# Run all tests
./mvnw test

# Run tests with coverage
./mvnw clean verify

# Run specific test class
./mvnw test -Dtest=AuthControllerTest
```

### Frontend Tests

```bash
cd frontend

# Run tests (when configured)
npm test
```

## 🎯 Features Roadmap

- [ ] Real-time notifications
- [ ] Chat between participants
- [ ] Activity ratings and reviews
- [ ] Advanced search with filters
- [ ] Mobile responsive design improvements
- [ ] Activity recommendations based on user interests
- [ ] Social media sharing
- [ ] Event calendar integration
- [ ] Google Maps integration for locations
- [ ] Photo uploads for activities and profiles

## 🐛 Known Issues

- H2 in-memory database resets on application restart
- Need to add production database configuration (PostgreSQL/MySQL)
- Frontend needs enhanced error handling
- Mobile UI needs optimization

## 📝 Environment Variables

### Backend (`application.properties`)

```properties
# Database
spring.datasource.url=jdbc:h2:mem:groupeout
spring.datasource.username=sa
spring.datasource.password=

# JWT Security
app.jwt.secret=<your-secret-key>
app.jwt.expiration-ms=86400000

# CORS
app.cors.allowed-origins=http://localhost:5173
```

### Frontend (`.env`)

```env
VITE_API_URL=http://localhost:8080
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👥 Authors

- Your Name - Initial work

## 🙏 Acknowledgments

- Spring Boot team for the excellent framework
- React team for the powerful UI library
- All contributors who help improve this project

## 📞 Support

For support, email support@groupeout.com or open an issue in the repository.

---

**Happy Sporting! 🏆**
