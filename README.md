# Cafe Finder – Smart Cafe Discovery Platform

Cafe Finder is a full-stack, single-page application built to help users search, filter, discover, review, and map cafes. Centered around a modern, responsive layout, it features JWT user registration/login, database review recalculation hooks, distance tracking, and Leaflet/OpenStreetMap styled map fallback overlays.

---

## Technical Stack

- **Frontend**: React 18, Vite, React Router DOM, Tailwind CSS (Glassmorphism + Dark Mode), Axios, React Icons, Leaflet Maps.
- **Backend**: Node.js, Express.js, JWT Authentication, REST API.
- **Database**: MongoDB (via Mongoose ODM).
- **APIs**: HTML5 Geolocation API, OpenStreetMap / Leaflet (interactive maps).

---

## Features

### Guest Users
- **Discovery Hero**: Search cafes using name, city, location address, or description keywords.
- **Advanced Filtering**: Filter cafes dynamically by Rating, Price Level, Distance (GPS enabled), and "Open Now" status.
- **Interactive Mapping**: Zoom and scroll on maps showing all cafe markers. Focuses instantly when hover-focusing listings.
- **HTML5 Geolocation**: Detect user coordinates with a single click, instantly displaying distances and allowing proximity filters.
- **Responsive Layout**: Designed for desktop and mobile viewports, featuring mobile menu drawers and floating map/list toggle FABs.

### Registered Users
- **User Authentication**: Secure sign-up, sign-in, session persistence (local storage header tokens), and sign-out controls.
- **Activity Profile**: View registration date, favorites count, and reviews submitted alongside a dashboard summary.
- **Favorites List**: Toggle cafes in and out of favorites with heart controls. View saved items in a dedicated catalog.
- **Cafe Reviews**: Add, edit, and delete reviews with a 1-5 star selector. Review updates trigger automatic database triggers recalculating average cafe ratings and totals.

---

## Directory Structure

```
CafeFinder/
├── backend/
│   ├── config/             # DB configuration (db.js)
│   ├── controllers/        # Request handlers (auth, cafes, reviews, favorites)
│   ├── middleware/         # Custom Middlewares (JWT verification, error handling)
│   ├── models/             # Schema definitions (User, Cafe, Review)
│   ├── routes/             # API Router mappings
│   ├── utils/              # Database seed script (seedData.js)
│   ├── server.js           # Server startup script
│   └── .env                # Backend environment configuration
├── frontend/
│   ├── src/
│   │   ├── components/     # Navbar, CafeCard, MapView, FilterBar, ReviewSection, Skeletons, Toast
│   │   ├── context/        # React Global States (AuthContext, CafeContext)
│   │   ├── hooks/          # Geolocation handlers
│   │   ├── pages/          # Home, Login, Register, Details, Favorites, Profile, Search, NotFound
│   │   ├── services/       # Axios API client (api.js)
│   │   ├── App.jsx         # Routes definition
│   │   └── main.jsx        # Mount point bootstrap
│   ├── index.html          # Page shell
│   ├── vite.config.js      # Vite dev settings + proxy API
│   ├── tailwind.config.js  # Styling guidelines
│   └── .env                # Client-side configuration
├── package.json            # Monorepo startup configuration
└── README.md               # Setup Guide (this file)
```

---

## API Endpoints List

### Authentication
- `POST /api/auth/register` - Create user account. Returns user info + JWT token.
- `POST /api/auth/login` - Authenticate user credentials. Returns user info + JWT token.

### User Profile
- `GET /api/users/profile` - Retrieves user details, favorites count, and review metrics. (Protected)

### Favorites
- `GET /api/favorites` - Get list of favorited cafes. (Protected)
- `POST /api/favorites/add` - Save cafe to favorites. Body: `{ cafeId }`. (Protected)
- `DELETE /api/favorites/remove` - Remove cafe from favorites. Query/Body: `?cafeId=XYZ`. (Protected)

### Cafes
- `GET /api/cafes` - Retrieve cafes list (supports filters: `rating`, `priceLevel`, `openNow`, `userLat`, `userLng`, `maxDistance`, `sortBy`).
- `GET /api/cafes/search` - Search cafes using keywords. Query: `?q=searchterm`.
- `GET /api/cafes/:id` - Fetch single cafe details.

### Reviews
- `GET /api/reviews/:cafeId` - Fetch all reviews left for a cafe.
- `POST /api/reviews` - Submit a review. Body: `{ cafeId, rating, reviewText }`. (Protected)
- `PUT /api/reviews/:id` - Update review text/rating. Body: `{ rating, reviewText }`. (Protected)
- `DELETE /api/reviews/:id` - Delete review. (Protected)

---

## Local Setup & Run Guide

### Prerequisites
- Make sure [Node.js](https://nodejs.org/) (v18 or higher recommended) is installed on your computer.
- Make sure a MongoDB instance is running locally on port `27017` (default URI: `mongodb://127.0.0.1:27017/cafefinder`). Alternatively, configure a MongoDB Atlas connection string in `backend/.env`.

### Setup Steps
1. **Navigate to the Project Root**:
   Open a terminal in the folder where the files were generated: `c:\Users\hp\Desktop\CafeFinder`.

2. **Install Dependencies**:
   Install all dependencies for root, backend, and frontend concurrently by running:
   ```bash
   npm run install-all
   ```

3. **Optional Database Seeding**:
   The backend server automatically checks the database status on start. If empty, it runs the seeding script (`backend/utils/seedData.js`) automatically to insert 10 cafes. If you wish to manually re-seed the database at any time, run:
   ```bash
   npm run seed
   ```

4. **Launch Local Servers**:
   Boot up both the React frontend (running on port `3000`) and Express backend server (running on port `5000`) simultaneously in watch mode:
   ```bash
   npm run dev
   ```

5. **Access the Web App**:
   Open your browser and navigate to `http://localhost:3000` to start exploring!

---

## Map Configuration
By default, the mapping container checks if a Google Maps script key is specified. Since no key is supplied inside the environment template, the client **automatically defaults to a styled Leaflet/OpenStreetMap layer** plotted with custom pins (coffee cups for cafes, pulsating blue dot for user GPS location). This guarantees the application works out of the box with zero third-party billing accounts required.
