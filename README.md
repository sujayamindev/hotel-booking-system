# Hotel Booking System

A modern, microservices-based hotel booking system built with Spring Boot and React. This system provides a complete solution for hotel management, room bookings, and payment processing.

## System Architecture

The application follows a microservices architecture with the following components:

### Backend Services

1. **API Gateway** (`api-gateway/`)
   - Entry point for all client requests
   - Routes requests to appropriate microservices
   - Handles cross-cutting concerns

2. **Room Service** (`room-service/`)
   - Manages hotel and room information
   - Handles room type configurations
   - Tracks room availability

3. **Booking Service** (`booking-service/`)
   - Manages booking operations
   - Handles booking validation
   - Tracks booking history

4. **Payment Service** (`payment-service/`)
   - Processes payment transactions
   - Manages payment records
   - Handles payment validation

5. **User Service** (`user-service/`)
   - Manages user accounts
   - Handles authentication
   - Manages user profiles

### Frontend Application

The frontend (`frontend/`) is built with React and includes:
- Modern UI with Material-UI components
- Responsive design
- State management
- REST API integration

## Features

### For Customers
- Browse hotels and room types
- View room availability
- Make room reservations
- Process payments
- View booking history
- Manage user profile

### For Administrators
- Manage hotels
- Configure room types
- Monitor bookings
- Track payments
- Manage user accounts

## Tech Stack

### Backend
- Java 17
- Spring Boot
- Spring Data JPA
- MySQL Database
- RESTful APIs
- Microservices Architecture

### Frontend
- React
- Material-UI
- Axios for API calls
- React Router for navigation
- Vite as build tool

## Setup Instructions

### Prerequisites
- Java 17 or higher
- Node.js 14 or higher
- MySQL 8.0 or higher
- Maven 3.6 or higher

### Database Setup
1. Install MySQL
2. Create a new database
3. Import the database schema from `database_2025_07_09_11_33.sql`

### Backend Services Setup

For each service (api-gateway, room-service, booking-service, payment-service, user-service):

1. Navigate to the service directory
2. Configure application.properties with your database credentials
3. Run the following commands:
```bash
mvn clean install
mvn spring-boot:run
```

Services will run on the following ports:
- API Gateway: 8080
- Room Service: 8082
- Booking Service: 8083
- Payment Service: 8084
- User Service: 8085

### Frontend Setup

1. Navigate to the frontend directory
2. Install dependencies:
```bash
npm install
```
3. Start the development server:
```bash
npm run dev
```

The frontend application will be available at `http://localhost:5173`

## API Documentation

### Room Service APIs
- GET /hotels - Get all hotels
- GET /hotels/{id} - Get hotel by ID
- POST /hotels - Add a new hotel
- PUT /hotels/{id} - Update hotel
- DELETE /hotels/{id} - Delete hotel
- GET /room-types - Get all room types
- GET /room-types/{id} - Get room type by ID
- GET /room-types/hotel/{hotelId} - Get room types by hotel

### Booking Service APIs
- GET /bookings - Get all bookings
- GET /bookings/{id} - Get booking by ID
- GET /bookings/user/{userId} - Get user's bookings
- POST /bookings - Create new booking
- PUT /bookings/{id} - Update booking
- DELETE /bookings/{id} - Delete booking

### API Gateway Endpoints
- POST /api/create-booking - Create a new booking with payment
- GET /api/room-availability - Check room availability

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the MIT License.
