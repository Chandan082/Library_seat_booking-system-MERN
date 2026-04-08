<<<<<<< HEAD
# Library_seat_booking-system-MERN
=======
# Library Seat Booking System (MERN)

Beginner-friendly MERN app where students can register/login, fill a profile, and book **1 seat** in a library with **100 total seats** (first-come, first-served).

## Features

- **JWT Auth**: register/login with email + password
- **Profile**: full name, college/hostel, room number
- **Seat booking**: seats 1–100, no double-booking, one booking per user, shows **Full** at 100
- **Admin view**: list top 100 bookings with user details

## Project structure

```
Web Wizard/
  client/   # React (Vite)
  server/   # Node + Express + Mongoose
```

## Prerequisites

- Node.js (you have v24+)
- MongoDB running locally (or MongoDB Atlas)

## Setup (Backend)

1. Create environment file:

   - Copy `server/.env.example` to `server/.env`
   - Update `MONGO_URI` and `JWT_SECRET`

2. Install and run:

```bash
cd server
npm install
npm run dev
```

Backend runs on `http://localhost:5000`.

## Setup (Frontend)

1. Create environment file:

   - Copy `client/.env.example` to `client/.env`
   - (Optional) change `VITE_API_URL` (defaults to `http://localhost:5000`)

2. Install and run:

```bash
cd client
npm install
npm run dev
```

Frontend runs on the Vite URL printed in terminal (example: `http://localhost:5174/`).

## Create an admin user

Admin routes require `role: "admin"`.

Run:

```bash
cd server
node scripts/createAdmin.js admin@example.com AdminPass123
```

Then login with that account and open `/admin`.

## MongoDB schemas (summary)

- **User**: email (unique), passwordHash (bcrypt), profile fields, role
- **Booking**: user (unique), seatNumber (unique), snapshot profile info, bookedAt

Uniqueness is enforced using MongoDB **unique indexes** so simultaneous seat booking attempts resolve correctly (one wins, one gets 409).

## REST API

Base URL: `http://localhost:5000`

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`

### User

- `GET /api/users/me` (JWT)
- `PUT /api/users/profile` (JWT)

### Booking

- `GET /api/bookings/availability` (JWT)
- `GET /api/bookings/me` (JWT)
- `POST /api/bookings` (JWT)

### Admin

- `GET /api/admin/bookings` (JWT + admin)

## Postman samples

### Register

`POST /api/auth/register`

```json
{
  "email": "student1@example.com",
  "password": "secret123"
}
```

### Login

`POST /api/auth/login`

```json
{
  "email": "student1@example.com",
  "password": "secret123"
}
```

Copy the `token` from login response and set header:

`Authorization: Bearer <token>`

### Update profile

`PUT /api/users/profile`

```json
{
  "fullName": "Student One",
  "collegeHostel": "Hostel A",
  "roomNumber": "A-103"
}
```

### Get seat availability

`GET /api/bookings/availability`

### Book a seat

`POST /api/bookings`

```json
{
  "seatNumber": 12
}
```

### Admin list

`GET /api/admin/bookings`

## Notes / common errors

- If you see `"MONGO_URI is missing"`: ensure `server/.env` exists.
- If you get `Seat already booked`: pick another available seat (first-come, first-served).

<!-- >>>>>>> 62e7d01 (entire code) -->
