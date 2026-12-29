# Sapphire Hotels: Hotel Booking System

A full-stack hotel booking app built as four Spring Boot microservices behind a Spring Cloud Gateway, with a React and Material UI frontend. Guests search hotels and book rooms; admins manage hotels, room types and users, and view rooms, bookings and payments, from a dashboard.

![Java 17](https://img.shields.io/badge/Java-17-007396?style=flat-square&logo=openjdk&logoColor=white) ![Spring Boot 3.5](https://img.shields.io/badge/Spring%20Boot-3.5-6DB33F?style=flat-square&logo=springboot&logoColor=white) ![React 19](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black) ![MUI 7](https://img.shields.io/badge/MUI-7-007FFF?style=flat-square&logo=mui&logoColor=white) ![MySQL 8](https://img.shields.io/badge/MySQL-8-4479A1?style=flat-square&logo=mysql&logoColor=white) ![Docker Compose](https://img.shields.io/badge/Docker-Compose-2496ED?style=flat-square&logo=docker&logoColor=white)

![Home page](docs/screenshots/home.webp)

## Contents

- [Features](#features)
- [Screenshots](#screenshots)
- [Architecture](#architecture)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Configuration](#configuration)
- [API](#api)
- [Data model](#data-model)
- [Project structure](#project-structure)
- [Deploying to a server](#deploying-to-a-server)
- [Known limitations](#known-limitations)

## Features

**Guests**
- Browse hotels and amenities on the home page, then search by city, dates and number of guests
- See each room type's price for the stay, capacity, bed, size and amenities
- Book a room through a single checkout (booking and payment are handled in one gateway call)
- Sign up, log in, and see past and upcoming bookings on the profile page
- Responsive layout from phones to large desktops

**Admins**
- Dashboard with totals (users, hotels, rooms, bookings, revenue), a room status chart and monthly bookings
- Add, edit and delete hotels, room types and users; rooms are created from each room type's room count
- View rooms, bookings and payments
- Filter any table by a chosen column

**Security**
- JWT authentication issued by user-service and checked at the gateway
- Role checks at the gateway, with owner checks in the user, booking and payment services: only admins can change hotels, room types and rooms, manage users, or see all bookings and payments; guests can read and edit only their own account and see only their own bookings and payments
- New sign-ups are always guests; only an admin can create admins or change an account's type
- The gateway passes the verified user id and type to the services (`X-Auth-User-Id`, `X-Auth-User-Type`) and strips any client-supplied copies; requests with path tricks (`;`, `//`, `..`, encoded slashes) are rejected
- Passwords hashed with BCrypt
- Secrets (database password, JWT key) come from `.env` and environment variables, never from the repository

## Screenshots

| Hotels | Rooms for a stay |
|---|---|
| ![Hotels section](docs/screenshots/hotels.webp) | ![Rooms page](docs/screenshots/rooms.webp) |

| Admin dashboard | Mobile |
|---|---|
| ![Admin dashboard](docs/screenshots/dashboard.webp) | <img src="docs/screenshots/mobile.webp" alt="Home page on a phone" width="260"> |

## Architecture

```
                 React frontend (Vite, MUI)
                            |
                            v
          API Gateway (Spring Cloud Gateway, :8080)
   routes /api/<service>/** and checks JWTs; also hosts
   create-booking, room-availability and room-type
   orchestration endpoints
        |             |              |              |
        v             v              v              v
  user-service   room-service  booking-service  payment-service
     :8081          :8082          :8083            :8084
        |             |              |              |
     user_db       room_db       booking_db      payment_db     (MySQL 8)
```

| Service | Responsibility | Database |
|---|---|---|
| `api-gateway` | Routing, JWT check, CORS, cross-service endpoints (book a room, room availability, manage room types) | none |
| `user-service` | Sign up, log in, JWT issuing, user CRUD | `user_db` |
| `room-service` | Hotels, room types, rooms, amenities | `room_db` |
| `booking-service` | Bookings and availability by date range | `booking_db` |
| `payment-service` | Payment records (mock: every payment is stored as `PAID`) | `payment_db` |

The gateway strips the first two path segments before forwarding, so `/api/room-service/hotels` reaches room-service as `/hotels`. Each service owns its database; Hibernate creates and updates the tables (`ddl-auto=update`).

## Tech stack

| Area | Tools |
|---|---|
| Backend | Java 17, Spring Boot 3.5, Spring Cloud Gateway (WebMVC), Spring Data JPA, jjwt 0.12, BCrypt, Maven wrapper |
| Frontend | React 19, Vite 6, MUI 7, MUI X Date Pickers, React Router 7, Axios, Recharts, Day.js |
| Data | MySQL 8 |
| Running | Docker Compose, or plain `mvnw` and `npm`; shell scripts in `deploy/` for a Linux server |

## Getting started

Both options need a `.env` file in the repository root:

```bash
cp .env.example .env
```

Then set the values in `.env` (see [Configuration](#configuration)). For `JWT_SECRET`, use at least 32 random characters, for example the output of `openssl rand -base64 48`.

### Option A: Docker Compose

Needs Docker with the Compose plugin.

```bash
docker compose up -d --build
```

This starts MySQL (the four databases are created by `mysql-init/init.sql`), the four services, the gateway and the frontend. The services take a minute or so to start. Once they are up, load the demo data:

```bash
set -a; . ./.env; set +a
docker exec -i hbs-mysql mysql -uroot -p"$MYSQL_ROOT_PASSWORD" < seed.sql
```

| URL | What |
|---|---|
| http://localhost:5173 | Frontend |
| http://localhost:8086 | API gateway |

Only these two ports are published. MySQL and the four services are reachable only inside the Compose network, so every request goes through the gateway's checks.

### Option B: Run each part locally

Needs JDK 17, Node.js 20 or later, and a local MySQL 8 server.

1. Create the databases:
   ```bash
   mysql -u root -p < mysql-init/init.sql
   ```
2. Set `DB_PASSWORD` in `.env` to your MySQL root password. The services connect as `root` (see each service's `application.properties`) and read `../.env` automatically.
3. Start each service in its own terminal, in this order: `user-service`, `room-service`, `booking-service`, `payment-service`, then `api-gateway`.
   ```bash
   cd user-service
   ./mvnw spring-boot:run    # mvnw.cmd spring-boot:run on Windows
   ```
4. After the services have started once (so the tables exist), load the demo data:
   ```bash
   mysql -u root -p < seed.sql
   ```
5. Start the frontend. `frontend/.env.development` already points it at the gateway on `http://localhost:8080`.
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
6. Open http://localhost:5173.

### Demo accounts

`seed.sql` adds 5 hotels, 11 room types, 15 rooms, 2 bookings and these users. All of them use the password `password123`.

| Role | Email |
|---|---|
| Admin | `admin@example.com` |
| Guest | `john.doe@example.com` |
| Guest | `jane.smith@example.com` |

## Configuration

Values in the root `.env` file (see `.env.example`):

| Variable | Used by | Purpose |
|---|---|---|
| `DB_PASSWORD` | Services run with `mvnw` or `java -jar` | MySQL password for `spring.datasource.password` |
| `JWT_SECRET` | user-service, api-gateway | JWT signing key, at least 32 characters; both must use the same value |
| `MYSQL_ROOT_PASSWORD` | Docker Compose | Root password for the MySQL container, also passed to the services |
| `VITE_API_BASE_URL` | Docker Compose (optional) | Gateway URL baked into the frontend build; defaults to `http://localhost:8086` |
| `CORS_ALLOWED_ORIGINS` | Docker Compose (optional), api-gateway with the `prod` profile | Origin allowed to call the gateway; defaults to `http://localhost:5173` |

Other settings, all with working local defaults:

| Setting | Where | Default |
|---|---|---|
| `JWT_EXPIRATION` | user-service | `86400000` (24 hours, in ms) |
| `SERVICES_USER_URL`, `SERVICES_ROOM_URL`, `SERVICES_BOOKING_URL`, `SERVICES_PAYMENT_URL` | api-gateway | `http://localhost:8081` to `8084` |
| `VITE_API_BASE_URL` | `frontend/.env.development`, `frontend/.env.production` | Gateway base URL, without a trailing `/api` |

Each service also has an `application-prod.properties` used with `--spring.profiles.active=prod`.

## API

All requests go through the gateway. Paths below are relative to the gateway (`http://localhost:8080` locally, `http://localhost:8086` with Docker).

**Gateway endpoints**

| Method | Path | Purpose | Token |
|---|---|---|---|
| POST | `/api/create-booking` | Book a room type for a date range and record the payment. The server checks the dates, guest count and free rooms for every night, and charges the nightly price times the nights; any price the client sends is ignored. For your own account; admins can book for anyone | Yes |
| GET | `/api/room-availability?hotelId=&checkIn=&checkOut=&guests=` | Room types with free rooms for a hotel, dates and guest count | No |
| POST, PUT | `/api/room-types/manage`, `/api/room-types/manage/{id}` | Create or update a room type together with its rooms | Admin |

**user-service** (`/api/user-service`)

| Method | Path | Purpose | Token |
|---|---|---|---|
| POST | `/signup` | Register (always a guest unless an admin calls it) | No |
| POST | `/login` | Log in; returns a JWT and the user | No |
| POST | `/logout` | Log out | No |
| GET | `/me` | Current user from the token | Yes |
| GET | `/validate-token` | Check a token | No |
| GET | `/users` | List all users | Admin |
| GET, PUT | `/users/{userId}` | Read or update an account (only an admin can change `userType`) | Owner or admin |
| DELETE | `/users/{userId}` | Delete an account | Admin |

**room-service** (`/api/room-service`)

| Method | Path | Purpose |
|---|---|---|
| GET, POST | `/hotels` | List or create hotels |
| GET, PUT, DELETE | `/hotels/{id}` | One hotel |
| GET, POST | `/room-types` | List or create room types |
| GET, PUT, DELETE | `/room-types/{id}` | One room type |
| GET | `/room-types/hotel/{hotelId}`, `/room-types/search?hotelId=&capacity=`, `/room-types/{id}/total-rooms`, `/room-types/amenities` | Room type lookups |
| GET, POST | `/rooms` | List or create rooms |
| GET, PUT, DELETE | `/rooms/{id}` | One room |
| GET | `/rooms/hotel/{hotelId}`, `/rooms/room-type/{roomTypeId}`, `/rooms/status?status=`, `/rooms/search?hotelId=&roomTypeId=&status=` | Room lookups |
| PUT | `/rooms/updateStatus` | Change a room's status |

All GET requests are public. POST, PUT and DELETE need an admin token.

**booking-service** (`/api/booking-service`): admin only, except `GET /bookings/user/{your id}`

| Method | Path | Purpose |
|---|---|---|
| GET, POST | `/bookings` | List or create bookings |
| GET, PUT, DELETE | `/bookings/{id}` | One booking |
| GET | `/bookings/user/{userId}`, `/bookings/hotel/{hotelId}`, `/bookings/availability` | Booking lookups |

**payment-service** (`/api/payment-service`): admin only, except `GET /payments/user/{your id}`

| Method | Path | Purpose |
|---|---|---|
| GET, POST | `/payments` | List or create payments |
| GET, PUT, DELETE | `/payments/{id}` | One payment |
| GET | `/payments/user/{userId}`, `/payments/booking/{bookingId}`, `/payments/status?status=` | Payment lookups |

Send the token as `Authorization: Bearer <token>`.

## Data model

| Table (database) | Main columns |
|---|---|
| `users` (`user_db`) | `user_id`, first and last name, `email`, `phone_number`, address fields, `password_hash` (BCrypt), `user_type` (`admin` or `guest`) |
| `hotels` (`room_db`) | `hotel_id`, `name`, `city`, `address`, `rating` |
| `room_types` (`room_db`) | `room_type_id`, `hotel_id`, `type`, `capacity`, `price` (per night), `total_rooms`, `bed_type`, `room_size_sqft`, eight amenity flags (`has_ac`, `has_wifi`, ...), `view_type`, `image_url` |
| `rooms` (`room_db`) | `room_id`, `hotel_id`, `room_type_id`, `room_number`, `status` (`AVAILABLE`, `BOOKED`, `MAINTENANCE`), set by admins; bookings are per room type and dates, not per room |
| `bookings` (`booking_db`) | `booking_id`, `user_id`, `hotel_id`, `room_type_id`, `check_in`, `check_out`, `guests` |
| `payments` (`payment_db`) | `payment_id`, `booking_id`, `user_id`, `card_holder_name`, `payment_status`, `amount` |

IDs across databases (for example `bookings.hotel_id`) are plain columns, not foreign keys, because each service has its own database.

## Project structure

```
hotel-booking-system/
├── api-gateway/         Gateway: routes, JwtAuthenticationFilter, orchestration controllers
├── user-service/        Controller/, Service/, Data/ (entity + repository), Security/ (JWT)
├── room-service/        Hotels, room types, rooms
├── booking-service/     Bookings
├── payment-service/     Payments
├── frontend/
│   └── src/
│       ├── pages/       Home, Rooms, Booking, BookingSuccess, Profile, Login, Signup, AdminDashboard, NotFound
│       ├── components/  home/ (hero and sections), layout/ (header, footer), rooms/
│       ├── services/    Axios calls per service
│       ├── config/api.js  Base URL and authenticated Axios instance
│       └── theme/theme.js MUI theme
├── deploy/              Start, stop, restart and health-check scripts for a Linux server
├── mysql-init/init.sql  Creates the four databases
├── seed.sql             Demo data
├── docker-compose.yml
└── .env.example
```

## Deploying to a server

The scripts in `deploy/` build and run the services as jars with the `prod` profile and serve the frontend build. They assume the repository is at `~/hotel-booking-system` and load `.env` from there. Maven must be installed, because the scripts call `mvn` and not the wrapper.

Before the first build:

1. Set the production database host and credentials in each service's `application-prod.properties` or through environment variables.
2. Set `VITE_API_BASE_URL` in `frontend/.env.production` to the public address of your gateway. It is built into the frontend, so rebuild after changing it.
3. Set `CORS_ALLOWED_ORIGINS` in `.env` to the address the frontend is served from. Without it, the gateway only accepts `http://localhost:5173`.
4. Block ports 8081 to 8084 from outside the server (see [Known limitations](#known-limitations)).

Then:

```bash
./deploy/start-all-services.sh              # build everything, then start
./deploy/start-all-services.sh --skip-build # start without rebuilding
./deploy/check-services.sh
./deploy/stop-all-services.sh
```

## Known limitations

- **The services trust the gateway.** room-service has no access check of its own, and the other services rely on the headers the gateway sets. With Docker Compose they are only reachable inside the Compose network. With Option B or the `deploy/` scripts, ports 8081 to 8084 listen on every network interface, so block them with a firewall or anyone who can reach them skips the gateway's checks.
- **Bookings and payments are view-only in the dashboard.** Their Edit and Delete buttons show, but don't change anything yet.
- **Two bookings at the same moment can overbook.** `create-booking` counts free rooms and then saves, with no lock or transaction across services, so simultaneous requests for the last room can both succeed.
- **No room is assigned.** A booking reserves one room of a type for its dates; the physical room number is not recorded.
- **Payments are a mock.** No payment provider is called; every payment is saved as `PAID`.
- **The JWT is kept in `localStorage`,** which is exposed to any script running on the page. An `httpOnly` cookie would be safer.
- **No automated tests** beyond Spring's default context-load tests, and the frontend has no test script.
- **No pagination** on list endpoints, and no global exception handlers.
- **JWT code is duplicated** between api-gateway and user-service.

## License

This was built as university coursework and has no license file, so no reuse rights are granted by default.
