# Hotel Booking System

A modern hotel booking system built with microservices architecture using Spring Boot and React.js.

## Project Status

⚠️ **Note:** This project is currently under development and not all features are complete.

## Architecture Overview

The system is built using a microservices architecture with the following components:

### Backend Services

- **API Gateway** (Port: 8080)
  - Handles routing and CORS configuration
  - Entry point for all client requests
  
- **User Service** (Port: 8081)
  - Manages user authentication and profiles
  - Handles user registration and login

- **Room Service** (Port: 8082)
  - Manages room inventory
  - Handles room availability and details

- **Booking Service** (Port: 8083)
  - Manages room bookings
  - Handles booking creation, modification, and cancellation

### Frontend

- Built with React + Vite
- Material-UI components for modern UI
- Responsive design for all devices

## Tech Stack

### Backend
- Java
- Spring Boot
- Spring Cloud Gateway
- MySQL Database
- Maven

### Frontend
- React.js
- Vite
- Material-UI (MUI)
- Axios for API calls
- React Router for navigation
- Day.js for date handling

## Prerequisites

To run this project, you need to have the following installed:
- Java 17 or higher
- Node.js 18 or higher
- MySQL 8.0 or higher
- Maven

## Setup Instructions

1. **Clone the repository**
   ```bash
   git clone [repository-url]
   cd hotel-booking-system
   ```

2. **Database Setup**
   - Create MySQL databases:
     ```sql
     CREATE DATABASE user_db;
     CREATE DATABASE room_db;
     CREATE DATABASE booking_db;
     ```
   - Update the database configurations in each service's `application.properties`

3. **Backend Services**
   Start each service in the following order:
   ```bash
   # Start API Gateway
   cd api-gateway
   mvn spring-boot:run

   # Start User Service
   cd ../user-service
   mvn spring-boot:run

   # Start Room Service
   cd ../room-service
   mvn spring-boot:run

   # Start Booking Service
   cd ../booking-service
   mvn spring-boot:run
   ```

4. **Frontend**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

The application will be available at:
- Frontend: http://localhost:5173
- API Gateway: http://localhost:8080

## Features (Planned)

- [ ] User Authentication
  - [ ] Registration
  - [ ] Login
  - [ ] Profile Management

- [ ] Room Management
  - [ ] Room Listing
  - [ ] Room Details
  - [ ] Room Availability

- [ ] Booking System
  - [ ] Room Booking
  - [ ] Booking Management
  - [ ] Booking History

- [ ] Admin Dashboard
  - [ ] Room Management
  - [ ] Booking Overview
  - [ ] User Management

## Contributing

This project is currently under development. Contribution guidelines will be added soon.

## License

[License details to be added]
