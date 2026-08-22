# TeamForge

A full-stack starter for intelligent hackathon team formation. It uses React + Vite on the client and Node.js, Express, and MongoDB on the API.

## Quick start

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy the API environment template:
   ```bash
   copy server\\.env.example server\\.env
   ```
3. Put your MongoDB connection string in `server/.env`.
4. Start both the client and server:
   ```bash
   npm run dev
   ```

The app runs at `http://localhost:5173` and the API at `http://localhost:5000`.

## Scripts

- `npm run dev` — run client and API together
- `npm run client` — run React only
- `npm run server` — run Express only
- `npm run build` — build the React app

## API routes

- `GET /api/health`
- `GET /api/profiles`
- `POST /api/profiles`
- `GET /api/teams/recommendations?size=4`

