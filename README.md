<p align="center">
  <h1 align="center">🏨 Hotel Booking System</h1>
  <p align="center">
    A full-stack hotel booking platform with microservices architecture
    <br />
    <a href="#features"><strong>Explore Features »</strong></a>
    <br />
    <br />
    <img src="https://img.shields.io/badge/Spring%20Boot-3.2+-6DB33F?style=flat-square&logo=springboot&logoColor=white" alt="Spring Boot 3.2+"/>
    <img src="https://img.shields.io/badge/React-18.0+-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React 18"/>
    <img src="https://img.shields.io/badge/MySQL-8.0-4479A1?style=flat-square&logo=mysql&logoColor=white" alt="MySQL"/>
    <img src="https://img.shields.io/badge/Material%20UI-5.0+-007FFF?style=flat-square&logo=mui&logoColor=white" alt="Material-UI"/>
    <img src="https://img.shields.io/badge/Oracle%20Cloud-Ready-F80000?style=flat-square&logo=oracle&logoColor=white" alt="Oracle Cloud"/>
  </p>
  <p align="center">
    <strong>🔗 <a href="http://168.138.169.184" target="_blank">Live Demo</a></strong>
  </p>
</p>

---

## 📋 Table of Contents
- [About The Project](#-about-the-project)
- [Features](#-features)
- [Architecture](#%EF%B8%8F-architecture)
- [Tech Stack](#️-tech-stack)
- [Getting Started](#-getting-started)
- [Project Structure](#-project-structure)
- [API Documentation](#-api-documentation)
- [Database Schema](#%EF%B8%8F-database-schema)
- [Deployment](#%EF%B8%8F-deployment)
- [Security](#-security)

---

## 🎯 About The Project

**Hotel Booking System** is a modern, scalable hotel management and booking platform built with microservices architecture. The system provides a seamless experience for customers to browse hotels, check room availability, make bookings, and process payments, while offering administrators comprehensive management tools.

### Key Highlights
- 🏗️ Microservices architecture with API Gateway
- 🔐 Secure JWT-based authentication
- 💳 Integrated payment processing
- 📱 Fully responsive Material-UI interface
- ☁️ Cloud-ready deployment (Oracle Cloud)
- 🎨 Modern design system with consistent branding

---

## ✨ Features

### 👨‍💼 Admin Features
| Feature | Description |
|---------|-------------|
| **🏨 Hotel Management** | Full CRUD operations for managing hotels |
| **🛏️ Room Type Management** | Create, update, and delete room types with pricing |
| **🗂️ Room Management** | Manage individual rooms and availability |
| **📊 Booking Overview** | View and manage all customer bookings |
| **🖼️ Image Management** | Upload and manage hotel and room images |
| **🔍 Search & Filter** | Advanced filtering by hotel, room type, and date |

### 🛍️ Customer Features
| Feature | Description |
|---------|-------------|
| **🔍 Browse Hotels** | View all available hotels with detailed information |
| **📅 Room Search** | Search rooms by check-in/out dates and guest count |
| **🛏️ Room Details** | View comprehensive room information and amenities |
| **💳 Secure Booking** | Complete booking flow with payment integration |
| **👤 User Profile** | Manage personal information and view booking history |
| **🔑 Password Management** | Secure password change functionality |
| **📱 Responsive Design** | Optimized for desktop, tablet, and mobile devices |

### 🔒 Security Features
| Feature | Description |
|---------|-------------|
| **🔐 JWT Authentication** | Secure token-based authentication |
| **🛡️ Role-Based Access** | Separate permissions for customers and admins |
| **🔒 Password Encryption** | BCrypt hashing for password storage |
| **🌐 CORS Protection** | Configured CORS policies for API security |
| **📁 Environment Variables** | Secure credential management |

---

## 🏗️ Architecture

This project follows a **microservices architecture** pattern with the following services:

```
┌─────────────────────────────────────────────────────────────┐
│                         Frontend                            │
│                    (React + Material-UI)                    │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                      API Gateway                            │
│                   (Spring Cloud Gateway)                    │
│                    Port: 8080                               │
└─────┬──────────┬──────────┬──────────┬────────────────┬─────┘
      │          │          │          │                │
      ▼          ▼          ▼          ▼                ▼
┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐
│  User    │ │  Room    │ │ Booking  │ │ Payment  │ │  MySQL   │
│ Service  │ │ Service  │ │ Service  │ │ Service  │ │ Database │
│ Port:8081│ │ Port:8082│ │ Port:8083│ │ Port:8084│ │ Port:3306│
└──────────┘ └──────────┘ └──────────┘ └──────────┘ └──────────┘
```

### Service Responsibilities

- **API Gateway**: Routes requests, handles CORS, and provides a unified entry point
- **User Service**: Authentication, user management, and profile operations
- **Room Service**: Hotel, room type, and room management
- **Booking Service**: Booking creation, retrieval, and management
- **Payment Service**: Payment processing and transaction management

---

## 🛠️ Tech Stack

### Backend
<table>
<tr>
<td align="center" width="96">
<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg" width="48" height="48" alt="Spring Boot" />
<br>Spring Boot 3.2+
</td>
<td align="center" width="96">
<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" width="48" height="48" alt="Java" />
<br>Java 17+
</td>
<td align="center" width="96">
<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" width="48" height="48" alt="MySQL" />
<br>MySQL 8.0
</td>
<td align="center" width="96">
<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/maven/maven-original.svg" width="48" height="48" alt="Maven" />
<br>Maven
</td>
</tr>
</table>

### Frontend
<table>
<tr>
<td align="center" width="96">
<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" width="48" height="48" alt="React" />
<br>React 18
</td>
<td align="center" width="96">
<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/materialui/materialui-original.svg" width="48" height="48" alt="Material-UI" />
<br>Material-UI 5
</td>
<td align="center" width="96">
<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" width="48" height="48" alt="JavaScript" />
<br>JavaScript ES6+
</td>
<td align="center" width="96">
<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg" width="48" height="48" alt="Vite" />
<br>Vite
</td>
</tr>
</table>

### Additional Technologies
- **Authentication:** JWT (JSON Web Tokens)
- **API Communication:** Axios, REST APIs
- **Routing:** React Router v6
- **State Management:** React Hooks
- **Build Tool:** Maven (Backend), Vite (Frontend)
- **Deployment:** Oracle Cloud Infrastructure, Nginx

---

## 🚀 Getting Started

### Prerequisites
- **Java Development Kit (JDK) 17+**
- **Node.js 18+ and npm**
- **MySQL Server 8.0+**
- **Maven 3.8+**
- **Git**

### Installation

#### 1️⃣ Clone the Repository
```bash
git clone https://github.com/sujayamindev/hotel-booking-system.git
cd hotel-booking-system
```

#### 2️⃣ Database Setup

```bash
# Login to MySQL
mysql -u root -p

# Create database
CREATE DATABASE hotel_booking_db;

# Create user (optional)
CREATE USER 'hbs_user'@'localhost' IDENTIFIED BY 'your_password';
GRANT ALL PRIVILEGES ON hotel_booking_db.* TO 'hbs_user'@'localhost';
FLUSH PRIVILEGES;
```

#### 3️⃣ Configure Backend Services

Secrets are not stored in the repo. Copy the example env file and fill it in:

```bash
cp .env.example .env
# Edit .env: set DB_PASSWORD (your MySQL password) and JWT_SECRET (32+ random characters,
# e.g. `openssl rand -base64 48`)
```

Each service reads `../.env` automatically (`spring.config.import`), so `./mvnw spring-boot:run` from a
service folder picks up `DB_PASSWORD` and `JWT_SECRET`. You can also export them as environment variables
instead. Database URL and username are in each service's `application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/user_db
spring.datasource.username=root
spring.datasource.password=${DB_PASSWORD}
```

Update API Gateway configuration in `api-gateway/src/main/resources/application.properties`:

```properties
# Service URLs
user.service.url=http://localhost:8081
room.service.url=http://localhost:8082
booking.service.url=http://localhost:8083
payment.service.url=http://localhost:8084
```

#### 4️⃣ Start Backend Services

```bash
# Start User Service
cd user-service
./mvnw spring-boot:run

# Start Room Service (new terminal)
cd room-service
./mvnw spring-boot:run

# Start Booking Service (new terminal)
cd booking-service
./mvnw spring-boot:run

# Start Payment Service (new terminal)
cd payment-service
./mvnw spring-boot:run

# Start API Gateway (new terminal)
cd api-gateway
./mvnw spring-boot:run
```

Or run everything with Docker (reads `MYSQL_ROOT_PASSWORD` and `JWT_SECRET` from `.env`):

```bash
cp .env.example .env   # then edit it
docker compose up -d --build
```

Or use the deployment scripts (they load `.env` from the repo root):

```bash
# Start all services
cd deploy
./start-all-services.sh

# Check service status
./check-services.sh

# Stop all services
./stop-all-services.sh
```

#### 5️⃣ Configure and Start Frontend

```bash
cd frontend

# Install dependencies
npm install

# Create .env file
cat > .env << EOL
VITE_API_BASE_URL=http://localhost:8080/api
EOL

# Start development server
npm run dev
```

#### 6️⃣ Access the Application

- **Frontend**: http://localhost:5173
- **API Gateway**: http://localhost:8080
- **User Service**: http://localhost:8081
- **Room Service**: http://localhost:8082
- **Booking Service**: http://localhost:8083
- **Payment Service**: http://localhost:8084

### 🔑 Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | `admin@hotel.com` | `admin123` |
| Customer | `customer@example.com` | `customer123` |

---

## 📁 Project Structure

```
hotel-booking-system/
│
├── 📂 api-gateway/                    # 🌐 API Gateway Service
│   ├── 📂 src/main/
│   │   ├── 📂 java/com/hbs/api_gateway/
│   │   │   ├── 📄 ApiGatewayApplication.java
│   │   │   ├── 📂 config/            # Gateway configuration
│   │   │   └── 📂 Controller/        # Gateway controllers
│   │   └── 📂 resources/
│   │       ├── 📄 application.properties
│   │       ├── 📄 application-prod.properties
│   │       └── 📄 application-cors.properties
│   └── 📄 pom.xml
│
├── 📂 user-service/                   # 👤 User Management Service
│   ├── 📂 src/main/
│   │   ├── 📂 java/com/hbs/user_service/
│   │   │   ├── 📄 UserServiceApplication.java
│   │   │   ├── 📂 controller/        # REST controllers
│   │   │   ├── 📂 service/           # Business logic
│   │   │   ├── 📂 repository/        # Data access layer
│   │   │   ├── 📂 model/             # Entity models
│   │   │   ├── 📂 dto/               # Data transfer objects
│   │   │   └── 📂 config/            # Security & JWT config
│   │   └── 📂 resources/
│   │       └── 📄 application.properties
│   └── 📄 pom.xml
│
├── 📂 room-service/                   # 🛏️ Room Management Service
│   ├── 📂 src/main/
│   │   ├── 📂 java/com/hbs/room_service/
│   │   │   ├── 📄 RoomServiceApplication.java
│   │   │   ├── 📂 controller/        # Hotel, RoomType, Room controllers
│   │   │   ├── 📂 service/           # Business logic
│   │   │   ├── 📂 repository/        # JPA repositories
│   │   │   └── 📂 model/             # Entity models
│   │   └── 📂 resources/
│   │       └── 📄 application.properties
│   └── 📄 pom.xml
│
├── 📂 booking-service/                # 📅 Booking Management Service
│   ├── 📂 src/main/
│   │   ├── 📂 java/com/hbs/booking_service/
│   │   │   ├── 📄 BookingServiceApplication.java
│   │   │   ├── 📂 controller/        # Booking controllers
│   │   │   ├── 📂 service/           # Business logic
│   │   │   ├── 📂 repository/        # Data access layer
│   │   │   └── 📂 model/             # Entity models
│   │   └── 📂 resources/
│   │       └── 📄 application.properties
│   └── 📄 pom.xml
│
├── 📂 payment-service/                # 💳 Payment Processing Service
│   ├── 📂 src/main/
│   │   ├── 📂 java/com/hbs/payment_service/
│   │   │   ├── 📄 PaymentServiceApplication.java
│   │   │   ├── 📂 controller/        # Payment controllers
│   │   │   ├── 📂 service/           # Payment logic
│   │   │   ├── 📂 repository/        # Data access layer
│   │   │   └── 📂 model/             # Entity models
│   │   └── 📂 resources/
│   │       └── 📄 application.properties
│   └── 📄 pom.xml
│
├── 📂 frontend/                       # ⚛️ React Frontend Application
│   ├── 📂 public/                    # Static assets
│   ├── 📂 src/
│   │   ├── 📄 App.jsx                # Main application component
│   │   ├── 📄 main.jsx               # Application entry point
│   │   ├── 📂 components/            # Reusable components
│   │   │   ├── 📂 layout/
│   │   │   │   ├── 📄 Header.jsx     # Navigation header
│   │   │   │   └── 📄 Footer.jsx     # Footer component
│   │   │   ├── 📂 home/
│   │   │   │   └── 📄 HeroSection.jsx
│   │   │   └── 📂 rooms/
│   │   │       ├── 📄 HotelHeader.jsx
│   │   │       └── 📄 RoomCard.jsx
│   │   ├── 📂 pages/                 # Page components
│   │   │   ├── 📄 Home.jsx           # Homepage
│   │   │   ├── 📄 RoomsPage.jsx      # Room browsing
│   │   │   ├── 📄 BookingPage.jsx    # Booking flow
│   │   │   ├── 📄 BookingSuccessPage.jsx
│   │   │   ├── 📄 ProfilePage.jsx    # User profile
│   │   │   ├── 📄 AdminDashboard.jsx # Admin panel
│   │   │   ├── 📄 LoginPage.jsx      # Authentication
│   │   │   ├── 📄 SignupPage.jsx     # Registration
│   │   │   └── 📄 NotFoundPage.jsx   # 404 error page
│   │   ├── 📂 services/              # API service layer
│   │   │   ├── 📄 userService.js     # User API calls
│   │   │   ├── 📄 roomService.js     # Room API calls
│   │   │   ├── 📄 bookingService.js  # Booking API calls
│   │   │   └── 📄 paymentService.js  # Payment API calls
│   │   ├── 📂 layouts/
│   │   │   └── 📄 MainLayout.jsx     # Main layout wrapper
│   │   ├── 📂 theme/
│   │   │   └── 📄 theme.js           # Material-UI theme
│   │   └── 📂 utils/
│   │       └── 📄 hotelImages.js     # Image utilities
│   ├── 📄 package.json
│   ├── 📄 vite.config.js
│   └── 📄 eslint.config.js
│
├── 📂 deploy/                         # 🚀 Deployment Scripts
│   ├── 📄 start-all-services.sh      # Start all services
│   ├── 📄 stop-all-services.sh       # Stop all services
│   └── 📄 check-services.sh          # Health check script
│
├── 📄 ORACLE_DEPLOYMENT_GUIDE.md     # ☁️ Cloud deployment guide
└── 📄 README.md                       # 📖 This file
```

---

## 📚 API Documentation

### Base URL
```
http://localhost:8080/api
```

### User Service Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/user-service/register` | Register new user | ❌ |
| POST | `/user-service/login` | User authentication | ❌ |
| GET | `/user-service/profile` | Get user profile | ✅ |
| PUT | `/user-service/profile` | Update user profile | ✅ |
| PUT | `/user-service/change-password` | Change password | ✅ |

### Room Service Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/room-service/hotels` | Get all hotels | ❌ |
| GET | `/room-service/hotels/{id}` | Get hotel by ID | ❌ |
| POST | `/room-service/hotels` | Create hotel | ✅ Admin |
| PUT | `/room-service/hotels/{id}` | Update hotel | ✅ Admin |
| DELETE | `/room-service/hotels/{id}` | Delete hotel | ✅ Admin |
| GET | `/room-service/room-types` | Get all room types | ❌ |
| GET | `/room-service/room-types/{id}` | Get room type by ID | ❌ |
| POST | `/room-service/room-types` | Create room type | ✅ Admin |
| DELETE | `/room-service/room-types/{id}` | Delete room type | ✅ Admin |
| GET | `/room-service/rooms` | Get all rooms | ❌ |
| GET | `/room-service/rooms/available` | Search available rooms | ❌ |
| POST | `/room-service/rooms` | Create room | ✅ Admin |

### Booking Service Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/booking-service/bookings` | Create booking | ✅ |
| GET | `/booking-service/bookings/user/{userId}` | Get user bookings | ✅ |
| GET | `/booking-service/bookings/{id}` | Get booking by ID | ✅ |
| GET | `/booking-service/bookings` | Get all bookings | ✅ Admin |
| PUT | `/booking-service/bookings/{id}` | Update booking | ✅ Admin |

### Payment Service Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/payment-service/payments` | Process payment | ✅ |
| GET | `/payment-service/payments/{id}` | Get payment details | ✅ |
| GET | `/payment-service/payments/booking/{bookingId}` | Get payment by booking | ✅ |

---

## 🗄️ Database Schema

### Key Entities

#### Users Table
```sql
CREATE TABLE users (
    user_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    role ENUM('CUSTOMER', 'ADMIN') DEFAULT 'CUSTOMER',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### Hotels Table
```sql
CREATE TABLE hotels (
    hotel_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(200) NOT NULL,
    location VARCHAR(255) NOT NULL,
    description TEXT,
    rating DECIMAL(2,1),
    image_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### Room Types Table
```sql
CREATE TABLE room_types (
    room_type_id INT PRIMARY KEY AUTO_INCREMENT,
    hotel_id INT NOT NULL,
    type_name VARCHAR(100) NOT NULL,
    base_price DECIMAL(10,2) NOT NULL,
    capacity INT NOT NULL,
    description TEXT,
    amenities JSON,
    FOREIGN KEY (hotel_id) REFERENCES hotels(hotel_id)
);
```

#### Rooms Table
```sql
CREATE TABLE rooms (
    room_id INT PRIMARY KEY AUTO_INCREMENT,
    room_type_id INT NOT NULL,
    room_number VARCHAR(20) NOT NULL,
    status ENUM('AVAILABLE', 'OCCUPIED', 'MAINTENANCE') DEFAULT 'AVAILABLE',
    FOREIGN KEY (room_type_id) REFERENCES room_types(room_type_id)
);
```

#### Bookings Table
```sql
CREATE TABLE bookings (
    booking_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    hotel_id INT NOT NULL,
    room_type_id INT NOT NULL,
    check_in DATE NOT NULL,
    check_out DATE NOT NULL,
    guests INT NOT NULL,
    rooms INT NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    status ENUM('PENDING', 'CONFIRMED', 'CANCELLED') DEFAULT 'PENDING',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id),
    FOREIGN KEY (hotel_id) REFERENCES hotels(hotel_id),
    FOREIGN KEY (room_type_id) REFERENCES room_types(room_type_id)
);
```

#### Payments Table
```sql
CREATE TABLE payments (
    payment_id INT PRIMARY KEY AUTO_INCREMENT,
    booking_id INT NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    payment_method VARCHAR(50),
    transaction_id VARCHAR(100),
    status ENUM('PENDING', 'COMPLETED', 'FAILED') DEFAULT 'PENDING',
    payment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (booking_id) REFERENCES bookings(booking_id)
);
```

---

## ☁️ Deployment

### Oracle Cloud Deployment

This application is deployed on Oracle Cloud Infrastructure. For detailed deployment instructions, see [ORACLE_DEPLOYMENT_GUIDE.md](ORACLE_DEPLOYMENT_GUIDE.md).

#### Production URLs
- **Frontend**: `http://your-frontend-ip`
- **API Gateway**: `http://your-backend-ip:8080`

#### Quick Deployment Steps

1. **Set up Oracle Cloud compute instances**
2. **Install required software** (Java, Node.js, MySQL, Nginx)
3. **Build and deploy backend services**
   ```bash
   ./mvnw clean package
   java -jar target/*.jar
   ```
4. **Build and deploy frontend**
   ```bash
   npm run build
   # Copy dist/ to nginx web root
   ```
5. **Configure Nginx** as reverse proxy
6. **Set up environment variables** for production

---

## 🔒 Security

### Authentication & Authorization
- **JWT Tokens**: Secure token-based authentication with expiration
- **Password Hashing**: BCrypt algorithm for password storage
- **Role-Based Access**: Separate permissions for customers and admins
- **Protected Routes**: Frontend route guards for authenticated pages

### API Security
- **CORS Configuration**: Controlled cross-origin resource sharing
- **Input Validation**: Server-side validation for all endpoints
- **SQL Injection Prevention**: JPA/Hibernate prepared statements
- **XSS Prevention**: Input sanitization and output encoding

### Production Security Checklist
- [ ] Enable HTTPS with SSL certificates
- [ ] Configure firewall rules
- [ ] Set strong database passwords
- [ ] Enable database encryption at rest
- [ ] Implement rate limiting
- [ ] Set up monitoring and logging
- [ ] Regular security audits
- [ ] Keep dependencies updated

---

## 🧪 Testing

### Run Backend Tests
```bash
# Run tests for specific service
cd user-service
./mvnw test

# Run all tests with coverage
./mvnw clean test jacoco:report
```

### Run Frontend Tests
```bash
cd frontend
npm run test
```

---

## 📝 Environment Variables

### Backend Services
Set in `.env` (see `.env.example`): `DB_PASSWORD`, `JWT_SECRET`, and `MYSQL_ROOT_PASSWORD` for Docker.

```properties
# Database
spring.datasource.url=jdbc:mysql://localhost:3306/hotel_booking_db
spring.datasource.username=your_username
spring.datasource.password=${DB_PASSWORD}

# JWT
jwt.secret=${JWT_SECRET}
jwt.expiration=86400000

# Server
server.port=8081
```

### Frontend
```env
VITE_API_BASE_URL=http://localhost:8080/api
```

---

## 📄 License

This project was developed for **educational purposes** as part of academic coursework

---

<p align="center">
  <sub>Built with ❤️ as a 2nd Year Software Engineering Project</sub>
</p>
