# Linkly URL shortener

A small URL-shortening starter built with React, Vite, and Express.

## Project structure

```text
.
├── server/
│   ├── routes/
│   │   └── urls.js       # Create short URLs
│   ├── index.js          # Express app and redirect route
│   └── store.js          # In-memory URL store
├── src/
│   ├── App.jsx           # Main page and short-link form
│   ├── main.jsx          # React entry point
│   └── styles.css        # Responsive page styles
├── index.html
├── package.json
└── vite.config.js
```

## Run locally

Requires Node.js 20.19+ or 22.12+.

```sh
npm install
npm run dev
```

Open the Vite URL shown in the terminal (usually `http://localhost:5173`). The
Express API listens on `http://localhost:3001`; Vite proxies `/api` requests to
it. Short links use the API's address in development.

## API

- `POST /api/urls` with `{ "url": "https://example.com" }` returns a short URL.
- `GET /:code` redirects to the original destination.
- `GET /api/health` reports service health.

Short links are stored in memory for this starter, so they are cleared when the
server restarts. Add durable storage and configurable public URLs before
deploying.
