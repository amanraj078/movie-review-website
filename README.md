# Movie Review Platform

A full-stack web application where users can browse movies, read and write reviews, give star ratings, and manage their watchlist. Built with React (Vite, TypeScript, Redux Toolkit) for the frontend and Node.js (Express, MongoDB, JWT) for the backend.

## Features

-   Browse & search movies with pagination and basic filters (genre, year, rating)
-   Movie details page with synopsis, cast, director, average rating, and user reviews
-   Users can submit reviews with star ratings and text
-   Average rating is calculated and stored per movie
-   Watchlist: add/remove movies per user
-   User profiles with review history and watchlist
-   Authentication with JWT (register/login)
-   Admin endpoint to add new movies
-   Responsive UI (mobile-first)
-   Trailer support

## Tech Stack

### Frontend

-   React + TypeScript (Vite)
-   React Router
-   Redux Toolkit
-   Tailwind CSS (optional)
-   Axios

### Backend

-   Node.js + Express
-   MongoDB + Mongoose
-   JSON Web Tokens (JWT) + bcrypt
-   express-validator, cors, dotenv

## Project Structure

### Backend (`/backend`)

```
backend/
├── controllers/       # Business logic for movies, users, reviews
├── models/            # Mongoose schemas (Movie, User, Review, Watchlist)
├── routes/            # API routes
├── middleware/        # Auth & error handling
├── config/            # DB connection etc.
├── server.js          # Express app entry point
└── seed.js            # (Optional) Seed sample movies
```

### Frontend (`/frontend`)

```
frontend/
├── src/
│   ├── api/           # Axios services (apiClient, movieService, userService)
│   ├── components/    # Reusable UI components (Navbar, MovieCard, ReviewForm)
│   ├── pages/         # Pages (Home, Movies, MovieDetails, Profile, AddMovie)
│   ├── redux/         # Redux store & slices (auth, movies, watchlist)
│   ├── App.tsx        # Main app with routes
│   └── main.tsx       # Entry point
```

## Installation & Setup

### 1. Clone Repository

```bash
git clone https://github.com/yourusername/movie-review-platform.git
cd movie-review-platform
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in `backend/`:

```env
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/moviedb?retryWrites=true&w=majority
JWT_SECRET=your_jwt_secret_here
PORT=5000
```

Start backend (development):

```bash
npm run dev
# or
node server.js
```

### 3. Frontend Setup

```bash
cd frontend
npm install
```

Edit `src/api/apiClient.ts` if your backend is not at the default:

```javascript
const apiClient = axios.create({
    baseURL: "http://localhost:5000/api",
});
```

Start frontend:

```bash
npm run dev
# default URL from Vite: http://localhost:5173
```

## Environment Variables

### Backend (`.env`)

-   `MONGO_URI` — MongoDB connection string
-   `JWT_SECRET` — secret used for signing tokens
-   `PORT` — server port (default 5000)

### Frontend

Put API base URL in `src/api/apiClient.ts` or use `.env` variables with Vite (`VITE_API_URL`), then reference `import.meta.env.VITE_API_URL`.

## API Endpoints

### Movies

-   `GET /api/movies` — list movies, supports query params (page, limit, genre, q)
-   `GET /api/movies/:id` — get movie details with reviews
-   `POST /api/movies` — add a new movie (admin; protected)

### Reviews

-   `GET /api/movies/:id/reviews` — get reviews for a movie
-   `POST /api/movies/:id/reviews` — add review (protected)

### Auth / Users

-   `POST /api/auth/register` — register user
-   `POST /api/auth/login` — login user (returns JWT)
-   `GET /api/users/:id` — get user profile + reviews
-   `PUT /api/users/:id` — update profile (protected)
-   `GET /api/users/:id/watchlist` — get watchlist (protected)
-   `POST /api/users/:id/watchlist` — add movie to watchlist (protected)
-   `DELETE /api/users/:id/watchlist/:movieId` — remove from watchlist (protected)

## Usage Flow

1. Register or login to obtain JWT token
2. Browse or search movies on the home or movies page
3. Open a movie to view details and reviews
4. Submit a review (requires login)
5. Add movie to watchlist (requires login)
6. Go to Profile to view your reviews and watchlist
7. Admin users can add movies using the Add Movie page (frontend) or `POST /api/movies` (API)

## Common Commands

### Backend

```bash
cd backend
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Seeding Sample Movies (Optional)

Create a `seed.js` in `backend/` (example) that inserts a few movies, then run:

```bash
node seed.js
```

## Troubleshooting

-   If frontend requests fail, check CORS on backend and confirm apiClient baseURL
-   If movieId is null in watchlist entries, ensure backend addToWatchlist validates movieId as a valid ObjectId and that the movie exists before insertion
-   For token/auth issues: confirm the same JWT_SECRET is used and the frontend sends `Authorization: Bearer <token>` header

## Deployment

-   **Frontend**: Vercel or Netlify (build with Vite)
-   **Backend**: Render, Railway, Heroku, or any node-compatible host
-   **Database**: MongoDB Atlas (production-ready)

## Future Improvements

-   Social login (Google/GitHub)
-   Review upvote/downvote or helpful marks
-   Recommendation engine (collaborative filtering / content-based)
-   Improved admin dashboard and role management
-   Pagination and filtering improvements (server-side)

## Author

Developed by Aman Raj Kashyap
