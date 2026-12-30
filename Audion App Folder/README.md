
# Audion — Full-Stack Audio Streaming & Creator Platform

Audion is a full-stack audio streaming web application and creator studio built with **Express**, **MongoDB**, **ImageKit**, and **React**. Designed with a dual-role architecture, Audion allows **Listeners** to discover mood-curated albums, search tracks in real time, and stream audio seamlessly across views, while **Artists** can upload audio files directly to cloud CDN storage and publish complete albums.

---

## Project Context & Development Approach

This project was built as a capstone milestone during my **backend software engineering learning journey**. Because my primary focus was mastering server-side architecture, authentication, database modeling, and cloud file handling, **I designed and built the entire Express/MongoDB backend from scratch**.

To bring the APIs to life as a complete, interactive product, **I collaborated with Google AI to scaffold and build the React frontend**, focusing on integrating my REST endpoints, handling HTTP-only cookie credentials, and delivering a responsive user experience.

### Backend Highlights (Built From Scratch)
- **Authentication & Security:** Custom registration and login flows with `bcryptjs` password hashing, JWT generation, and `HTTP-only` cookie session management.
- **Role-Based Access Control (RBAC):** Middleware guards separating standard `user` (Listener) permissions from `artist` (Creator) upload and publishing privileges.
- **Cloud Media Pipeline:** In-memory multipart file parsing with `Multer` streamed to **ImageKit** CDN storage, persisting track metadata and relational album references in MongoDB.
- **Input Validation & REST Design:** Structured Express routes, controllers, and `express-validator` rules for clean error handling.

---

## Key Features

### For Listeners
- **Uninterrupted Persistent Audio Player:** Global playback state powered by React Context keeps audio streaming continuously while navigating between Discover, Album views, and Creator Studio, complete with seek bar, track queue controls, and volume adjustment.
- **Interactive Discovery & Real-Time Search:** Filter tracks and albums instantly by title, artist, or category with dynamic spotlight recommendations and shuffle playback.
- **Full Album Experiences:** Dedicated album views with tracklists and one-click continuous album playback.
- **Responsive Mobile & Desktop UI:** Adaptive layout featuring a collapsible sidebar on desktop and a native-style bottom navigation tab bar on mobile devices.

### For Artists (Creator Studio)
- **Direct Cloud Audio Uploads:** Multipart audio file uploads handled via `Multer` memory storage and hosted on **ImageKit** CDN.
- **Album Curation & Publishing:** Bundle uploaded tracks into cohesive album releases stored in MongoDB.
- **Role-Based Access Control:** Protected frontend routes and backend middleware restrict studio tools and upload endpoints exclusively to authenticated `artist` accounts.

---

## Tech Stack

### Backend (Custom Built)
- **Runtime & Framework:** Node.js, Express
- **Database & ODM:** MongoDB, Mongoose
- **Authentication & Security:** JSON Web Tokens (JWT) via HTTP-only cookies, `bcryptjs`, `express-validator`, CORS
- **File Handling & Cloud Storage:** `Multer`, `@imagekit/nodejs`

### Frontend (AI-Assisted)
- **Framework:** React (Vite)
- **Routing:** React Router DOM
- **Styling:** Tailwind CSS
- **HTTP Client:** Axios (configured with `withCredentials: true` for cookie-based auth)
- **Icons:** Lucide React

---

## System Architecture & Folder Structure

```text
audion/
├── backend/
│   ├── controllers/        # Auth, track upload, and album business logic
│   ├── middlewares/        # JWT verification, role guards, request validation
│   ├── models/             # Mongoose schemas (User, Track, Album)
│   ├── routes/             # REST API endpoints (/api/auth, /api/track)
│   ├── services/           # ImageKit cloud storage integration
│   └── app.js              # Express app & CORS configuration
│
└── frontend/
    └── src/
        ├── api/            # Pre-configured Axios instance
        ├── components/     # Modular UI (Landing, Discover, Layout, BottomPlayer)
        ├── context/        # AuthContext & global PlayerContext
        └── pages/          # LandingPage, Login, Register, HomePage, AlbumDetailPage, StudioPage
```

---

## API Reference

### Authentication (`/api/auth`)

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/register` | Public | Register a new `user` or `artist` and issue an HTTP-only JWT cookie |
| `POST` | `/login` | Public | Authenticate via username or email and issue `LoginToken` cookie |
| `POST` | `/logout` | Public | Clear authentication cookie |

### Tracks & Albums (`/api/track`)

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/get-all-tracks` | Authenticated | Fetch catalog tracks populated with artist details |
| `GET` | `/get-track/:trackId` | Authenticated | Fetch a single track by ID |
| `GET` | `/get-all-albums` | Authenticated | Fetch all published albums |
| `GET` | `/get-album/:albumId` | Authenticated | Fetch an album with its populated tracklist |
| `POST` | `/upload-track` | Artist Only | Upload an audio file (`multipart/form-data`) to ImageKit and save metadata |
| `POST` | `/create-album` | Artist Only | Create a new album referencing uploaded track IDs |

---

## Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB instance (Local or MongoDB Atlas)
- ImageKit account (Private Key for audio storage)

### 1. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:
```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
```

Start the backend server:
```bash
npm run dev
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser to explore the landing page, create a Listener or Artist account, and start streaming.

---

## Future Roadmap
- User playlists and liked songs collections
- Audio duration extraction and waveform visualization on uploaded tracks
- Pagination and infinite scroll for large catalogs
- Custom album cover art uploads

