# Changelog

All notable changes to the **Stock Price Project** are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and entries are ordered from newest to oldest.

---

## [Unreleased]

---

## [2026-12-03] — Documentation, Changelog & Beginner Comments

### Added
- Created `CHANGELOG.md` documenting the entire project history from the initial commit (`0f17199`) to the latest updates.

### Changed
- Updated `README.md` with full feature list, tech stack, environment variable setup (`MONGO_URI`, `JWT_SECRET`, `HF_TOKEN`, `VITE_API_URL`), project structure, and changelog link.
- Added detailed, beginner-friendly inline comments across `frontend/src/components/StockCard.jsx` explaining imports, state (`useState`, `useRef`), price trend logic, chart screenshot capture (`html2canvas`), AI visual analysis API calls, and JSX rendering.

---

## [2026-09-05] — Central API Configuration & Vercel Deployment Fix (`c7fb37d`)

### Added
- Created `frontend/src/config.js` to centralize the backend `API_URL` configuration in one place for Vercel deployment and local development.

### Changed
- Updated all frontend components, pages, and context to import `API_URL` from `frontend/src/config.js`:
  - `frontend/src/context/AuthContext.jsx`
  - `frontend/src/components/CompactStockCard.jsx`
  - `frontend/src/components/FloatingChatbot.jsx`
  - `frontend/src/components/NewsFeed.jsx`
  - `frontend/src/components/RiskProfile.jsx`
  - `frontend/src/components/StockCard.jsx`
  - `frontend/src/components/StockChart.jsx`
  - `frontend/src/pages/AiAdvisor.jsx`
  - `frontend/src/pages/Dashboard.jsx`
  - `frontend/src/pages/Watchlist.jsx`
- Updated `backend/routes/aiRoutes.js` to align with the deployment fixes.

### Removed
- Deleted `backend/jobs/cronJobs.js` (keep-alive cron job).
- Removed `node-cron` dependency from `backend/package.json` and its initialization from `backend/server.js`.

---

## [2026-08-31] — AI Fetch Fix, Seed Script & Keep-Alive Cron (`82b57ff`, `6540b9d`)

### Added
- Added `backend/seed.js` script to seed initial stock/database data.
- Added `backend/jobs/cronJobs.js` using `node-cron` to keep the backend server alive *(later removed on 2026-09-05)*.
- Enforced Node.js `>=18` in `backend/package.json` so built-in `fetch` is supported for AI API requests.

### Changed
- Improved error logging in `backend/routes/aiRoutes.js` to diagnose AI internal server errors.
- Updated `frontend/src/components/FloatingChatbot.jsx` and `backend/server.js`.

### Fixed
- Fixed AI internal server error caused by missing native `fetch` on older Node.js versions.

---

## [2026-08-30] — Yahoo Finance v4 Upgrade & Bug Fixes (`9599416`, `419ba67`, `92c6acc`)

### Changed
- Upgraded `yahoo-finance2` to version 4 in `backend/package.json` and `backend/package-lock.json`.
- Updated `backend/routes/stockRoutes.js`, `backend/server.js`, and root `package.json` / `package-lock.json` for Node setup and `yahoo-finance2` v4 compatibility.
- Updated `frontend/src/pages/Dashboard.jsx` to handle updated stock data behavior.

### Fixed
- Fixed crashing bug caused by `yahoo-finance2` v4 initialization/usage in `backend/routes/stockRoutes.js` and `backend/server.js`.
- Fixed hardcoded news API URL in `frontend/src/components/NewsFeed.jsx`.

---

## [2026-08-28] — Dynamic API URLs & Deployment Trigger (`4f03d4b`, `228eff2`, `d611424`)

### Changed
- Updated `frontend/src/pages/Login.jsx`, `frontend/src/pages/Register.jsx`, and `frontend/src/context/AuthContext.jsx` to use dynamic API URLs instead of hardcoded localhost endpoints.
- Updated API URL handling across `CompactStockCard.jsx`, `FloatingChatbot.jsx`, `NewsFeed.jsx`, `RiskProfile.jsx`, `StockCard.jsx`, `StockChart.jsx`, `AiAdvisor.jsx`, `Dashboard.jsx`, and `Watchlist.jsx`.
- Updated `README.md`.

### Fixed
- Resolved Vercel Git author email deployment block (`228eff2`, `4f03d4b`).

---

## [2026-08-26] — AI Features, Charts, News & UI Overhaul (`2345baf`)

### Added
- **Backend AI & Testing**:
  - `backend/routes/aiRoutes.js` for AI advisor, chatbot, and chart visual analysis endpoints.
  - `backend/testHuggingFace.js` and `backend/testYahoo.js` for testing Hugging Face and Yahoo Finance integrations.
- **Frontend Components & Pages**:
  - `frontend/src/pages/AiAdvisor.jsx` — Dedicated AI Advisor page.
  - `frontend/src/components/FloatingChatbot.jsx` — Floating AI chat widget.
  - `frontend/src/components/CompactStockCard.jsx` — Compact stock card view.
  - `frontend/src/components/StockChart.jsx` — Interactive stock price chart component.
  - `frontend/src/components/NewsFeed.jsx` — Stock/market news feed component.
  - `frontend/src/components/RiskProfile.jsx` — User risk profile component.
- **Project Tooling & Docs**:
  - Root `package.json` and `package-lock.json` with `concurrently` scripts (`install:all`, `dev`, `dev:frontend`, `dev:backend`).
  - Root `README.md` with setup and usage instructions.

### Changed
- Expanded `backend/routes/stockRoutes.js` and `backend/server.js` to support new stock, chart, and AI routes.
- Updated `frontend/src/App.jsx`, `Navbar.jsx`, `Dashboard.jsx`, `Watchlist.jsx`, `StockCard.jsx`, `Login.jsx`, `Register.jsx`, and `frontend/src/index.css` with new routes, visual chart analysis, and glassmorphism UI styling.
- Updated `.gitignore`.

---

## [2026-08-16] — Initial Commit (`0f17199`)

### Added
- **Backend (Node.js + Express + MongoDB)**:
  - `backend/server.js` entry point and Express configuration.
  - Models: `backend/models/User.js`, `backend/models/Stock.js`, `backend/models/Watchlist.js`.
  - Middleware: `backend/middleware/authMiddleware.js` for JWT authentication.
  - Routes: `backend/routes/authRoutes.js` (register/login) and `backend/routes/stockRoutes.js` (stocks & watchlist).
- **Frontend (React + Vite)**:
  - `frontend/src/App.jsx`, `frontend/src/main.jsx`, `frontend/index.html`, `frontend/vite.config.js`.
  - Context: `frontend/src/context/AuthContext.jsx` for authentication state.
  - Pages: `Dashboard.jsx`, `Watchlist.jsx`, `Login.jsx`, `Register.jsx`.
  - Components: `Navbar.jsx`, `StockCard.jsx`.
  - Base styling and assets (`index.css`, `App.css`, `public/`).
- Project configuration files (`.gitignore`, `frontend/.gitignore`, `frontend/.oxlintrc.json`, `frontend/README.md`).
