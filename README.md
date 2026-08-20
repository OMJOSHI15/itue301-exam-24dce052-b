# itue301-exam-24dce052-b

ITUE301 — Advanced Web Development Frameworks, Open-Book Practical Exam **Set B**.
Full-stack library system (React + Express + MongoDB/Mongoose) covering all
five tasks: React component architecture, routing & state, a REST API with
custom middleware, API consumption in React, and Mongoose schema design with
validation.

## Project structure

```
book-management-system/
├── frontend/   React app (Vite) — Tasks 1, 2, 4
├── backend/    Express API + Mongoose models — Tasks 3, 5
├── .env.example
├── .gitignore
└── README.md
```

## 1. MongoDB setup

Either run MongoDB locally, or use a free MongoDB Atlas cluster.

**Local:**
```
brew tap mongodb/brew
brew install mongodb-community
mongod --dbpath ~/data/db
```

**Atlas:** create a free cluster at mongodb.com/atlas, then grab the
connection string from Database → Connect → Drivers.

## 2. Backend setup and run

```
cd backend
cp .env.example .env      # fill in MONGO_URI if using Atlas; local default already works
npm install
npm start                 # or: node server.js
```
Runs on `http://localhost:5100` by default. To load sample data and see a
demonstrated schema validation failure (Task 5), run:
```
npm run seed
```

## 3. Frontend setup and run

```
cd frontend
cp .env.example .env.local   # point at wherever the backend is running
npm install
npm run dev
```
Opens at `http://localhost:5173`.

## Required environment variables

| File | Variable | Purpose |
|---|---|---|
| `backend/.env` | `MONGO_URI` | MongoDB connection string (never hardcoded, never committed) |
| `backend/.env` | `PORT` | Port the Express server listens on (default 5100) |
| `frontend/.env.local` | `VITE_API_BASE_URL` | Base URL the React app calls for the backend API |

## API endpoints (Task 3)

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/v1/books` | Return all books |
| GET | `/api/v1/borrowings` | Return all borrowing records |
| POST | `/api/v1/borrowings` | Create a new borrowing record |

Every request is logged via a custom `requestLogger` middleware in the
format `[METHOD] [PATH] [TIMESTAMP]`, and a global error-handling middleware
(registered last) returns clean JSON errors instead of raw stack traces or
raw Mongoose error objects.
