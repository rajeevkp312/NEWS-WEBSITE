# Frontend (Vite + React + TS)

## Setup

1) Create env file

Copy `.env.example` to `.env` and set your backend API base URL:

```
VITE_API_URL=http://localhost:5000/api/v1
```

2) Install and run

```
npm install
npm run dev
```

The app will start on http://localhost:5173

## Features

- Public pages: Home, Videos, Video Detail, Blog, Blog Post Detail, About, Contact, Search
- Admin pages: Login, Dashboard, Posts (CRUD), New Post (Rich Text Editor), Comments moderation, Categories
- Global search across videos and blog posts
- YouTube videos are served via backend cache (MongoDB)

## Notes

- Ensure the backend is running and CORS allows http://localhost:5173
- Auth token is stored in localStorage and attached to API calls when logged in
