# Mechanic On Demand

A full-stack Uber-like mechanic service application built with Spring Boot 3.1 (Java 17) and React 18.

## 🚀 Features

- **Backend**: Spring Boot 3.1 with Java 17
- **Frontend**: React 18 with Bootstrap 5
- **Database**: MySQL 8
- **Authentication**: JWT-based security
- **Real-time**: WebSocket support
- **Containerization**: Docker Compose setup

## 📁 Project Structure

```
mechanic-on-demand/
├── backend/                 # Spring Boot Backend
│   ├── src/main/java/com/mechanicondemand/
│   │   ├── config/         # Configuration classes
│   │   ├── controller/     # REST controllers
│   │   ├── dto/           # Data Transfer Objects
│   │   ├── entity/        # JPA entities
│   │   ├── enums/         # Enumerations
│   │   ├── repository/    # Data repositories
│   │   ├── service/       # Business logic
│   │   ├── events/        # Event handling
│   │   ├── exceptions/    # Custom exceptions
│   │   └── utils/         # Utility classes
│   └── resources/application.yml
├── frontend/               # React Frontend
│   ├── src/
│   │   ├── api/           # API service calls
│   │   ├── components/    # React components
│   │   ├── context/       # React context
│   │   ├── hooks/         # Custom hooks
│   │   ├── styles/        # CSS styles
│   │   └── utils/         # Utility functions
│   └── public/
├── docker-compose.yml     # Docker services
└── README.md
```

## 🛠️ Tech Stack

### Backend
- **Spring Boot 3.1** - Main framework
- **Java 17** - Programming language
- **Spring Security** - Authentication & authorization
- **Spring Data JPA** - Data persistence
- **MySQL 8** - Database
- **JWT** - Token-based authentication
- **WebSocket** - Real-time communication
- **Lombok** - Code generation
- **Maven** - Build tool

### Frontend
- **React 18** - UI framework
- **React Router DOM** - Client-side routing
- **Bootstrap 5** - CSS framework
- **Axios** - HTTP client
- **React Toastify** - Notifications

## 🚀 Quick Start

### Prerequisites
- Java 17+
- Node.js 18+
- Docker & Docker Compose
- Maven 3.6+

### Using Docker Compose (Recommended)

1. **Clone and navigate to the project:**
   ```bash
   cd mechanic-on-demand
   ```

2. **Start all services:**
   ```bash
   docker-compose up -d
   ```

3. **Access the application:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8081
   - Database Admin (Adminer): http://localhost:8082

### Manual Setup

#### Backend Setup
```bash
cd backend
mvn clean install
mvn spring-boot:run
```

#### Frontend Setup
```bash
cd frontend
npm install
npm start
```

## 🔧 Configuration

### Database Configuration
The application uses MySQL 8. Update `backend/src/main/resources/application.yml`:

```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/mechanic_db
    username: root
    password: password
```

### JWT Configuration
JWT secret and expiration can be configured in `application.yml`:

```yaml
spring:
  security:
    jwt:
      secret: mySecretKey
      expiration: 86400000  # 24 hours
```

## 📊 Services

- **MySQL**: Database server (Port 3307)
- **Adminer**: Database administration (Port 8082)
- **Backend**: Spring Boot API (Port 8081)
- **Frontend**: React application (Port 3000)

## 🔐 Security

- JWT-based authentication
- Spring Security configuration
- CORS enabled for frontend communication
- Password encryption

## 📝 API Endpoints

The backend provides RESTful APIs for:
- User authentication (login/register)
- Service management
- Booking system
- Real-time notifications

## 🐳 Docker Services

- **mysql**: MySQL 8 database
- **adminer**: Database administration tool
- **backend**: Spring Boot application
- **frontend**: React application with Nginx

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions, please open an issue in the repository.



