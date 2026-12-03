# Stock Price Project

A full-stack stock tracking and AI-powered market analysis web application built with **React (Vite)** on the frontend and **Node.js, Express, MongoDB, and Socket.IO** on the backend.

## ✨ Features

- **Real-Time Stock Tracking**: Live stock quotes powered by `yahoo-finance2` and real-time price updates pushed over WebSockets (`socket.io`).
- **Interactive Charts**: Historical price charts rendered with `recharts` (`StockChart.jsx`).
- **AI Visual Chart Analysis**: Capture a screenshot of any stock chart using `html2canvas` and send it to the AI vision endpoint for instant technical insights (`StockCard.jsx`).
- **AI Advisor & Floating Chatbot**: Dedicated AI Advisor page (`AiAdvisor.jsx`) and a floating chat assistant (`FloatingChatbot.jsx`) powered by Hugging Face models.
- **Market News & Risk Profile**: Live market news feed (`NewsFeed.jsx`) and investor risk profile assessment (`RiskProfile.jsx`).
- **Personal Watchlist & Auth**: JWT-based user registration/login (`authRoutes.js`) and personal stock watchlists (`Watchlist.jsx`).

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite, React Router, Axios, Recharts, Lucide React, Socket.IO Client, `html2canvas`
- **Backend**: Node.js (`>=18`), Express 5, MongoDB & Mongoose, Socket.IO, `yahoo-finance2`, JSON Web Tokens (`jsonwebtoken`), `bcryptjs`
- **AI Integration**: Hugging Face Inference API (`HF_TOKEN`)

## 🚀 Getting Started

### Prerequisites

- **Node.js** `v18` or higher (required for native `fetch` support in the backend)
- **npm**
- A **MongoDB** connection string (`MONGO_URI`)
- A **Hugging Face** API token (`HF_TOKEN`) for AI features

### Installation

1. **Clone the repository**:
   ```bash
   git clone <your-repository-url>
   cd Stock_Price_Project
   ```

2. **Install all dependencies** (root, frontend, and backend):
   ```bash
   npm run install:all
   ```

3. **Configure environment variables**:
   Create a `.env` file inside the `backend/` folder:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   HF_TOKEN=your_huggingface_api_token
   ```
   *(Optional)* Create a `.env` file inside `frontend/` if you want to override the default backend URL:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```
   By default, [frontend/src/config.js](frontend/src/config.js) uses `http://localhost:5000/api` in development mode and the hosted Render backend in production.

### Running the App Locally

To start both the frontend and backend development servers simultaneously:

```bash
npm run dev
```

- **Frontend (Vite + React)**: `http://localhost:5173`
- **Backend (Express + Socket.IO)**: `http://localhost:5000`

To seed initial stock data into MongoDB (optional):
```bash
node backend/seed.js
```

## 📂 Project Structure

```text
Stock_Price_Project/
├── backend/
│   ├── middleware/       # JWT authentication middleware
│   ├── models/           # Mongoose schemas (User, Stock, Watchlist)
│   ├── routes/           # Express API routes (auth, stocks, ai)
│   ├── seed.js           # Database seed script
│   └── server.js         # Express + Socket.IO entry point
├── frontend/
│   ├── src/
│   │   ├── components/   # StockCard, CompactStockCard, StockChart, FloatingChatbot, NewsFeed, RiskProfile, Navbar
│   │   ├── context/      # AuthContext for login state
│   │   ├── pages/        # Dashboard, Watchlist, AiAdvisor, Login, Register
│   │   └── config.js     # Centralized API_URL configuration
│   └── vite.config.js
├── CHANGELOG.md          # Complete history of project changes
├── package.json          # Root scripts (concurrently)
└── README.md
```

## 📜 Available Scripts

- `npm run install:all` — Installs dependencies for root, frontend, and backend.
- `npm run dev` — Starts both frontend and backend servers together.
- `npm run dev:frontend` — Starts only the Vite frontend dev server.
- `npm run dev:backend` — Starts only the Express backend dev server (`nodemon`).

## 📝 Changelog

See [CHANGELOG.md](CHANGELOG.md) for a detailed history of all additions, updates, fixes, and removals.
