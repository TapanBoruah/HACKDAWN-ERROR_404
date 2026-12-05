# 🌄 HackDawn: Team Error 404

A travel and eco-tourism web app for **Northeast India**, built at the **HackDawn** hackathon. It helps visitors explore Assam, Arunachal Pradesh, Nagaland and Manipur, find nearby dustbins on a live map, and chat with an AI travel assistant. It also rewards users for keeping places clean.

## ✨ Features

- 🗺️ **State guides** for Assam, Arunachal Pradesh, Nagaland and Manipur, covering culture, the best time to visit, transport, local slang and top attractions
- 🗑️ **Eco map**: finds your location and shows nearby dustbins on an interactive Leaflet map, with the distance to each one
- 🏅 **Rewards**: logged-in users earn points for eco-friendly actions
- 🤖 **AI travel chat**: real-time chatbot over Socket.IO, backed by an LLM API
- 🔐 **Accounts**: register and log in with JWT authentication and hashed passwords
- 🌌 **Animated UI**: 3D moon and starfield (Three.js / React Three Fiber), rain effects and Framer Motion transitions

## 🧰 Tech stack

| Layer | Tech |
|---|---|
| Frontend | React 19, Vite, Tailwind CSS 4, React Router, React Three Fiber + Drei, Leaflet / React-Leaflet, Framer Motion, socket.io-client |
| Backend | Node.js, Express 5, Mongoose, Socket.IO, JWT, bcrypt |
| Database | MongoDB |
| AI | Any OpenAI-compatible chat completion API |

## 📁 Project structure

```
HACKDAWN-ERROR_404/
├── backend/
│   ├── config/         # MongoDB connection
│   ├── controller/     # auth + user (profile, rewards)
│   ├── middlewares/    # JWT auth
│   ├── models/         # User, Bin
│   ├── routes/         # /auth, /user
│   └── server.js       # Express + Socket.IO chat server
└── frontend/
    └── src/
        ├── auth/       # Login, Register
        ├── components/ # Hero, MapView, DustbinWidget, Chat, 3D backgrounds
        │   └── state/  # state guide pages and data
        └── App.jsx
```

## 🔌 API

| Method | Route | Description |
|---|---|---|
| POST | `/register` | Create an account |
| POST | `/login` | Log in, receive a JWT |
| GET | `/profile` | Get the logged-in user's profile |
| PUT | `/rewards` | Add reward points |

Socket.IO events: `user_message` → `bot_typing`, `bot_message`.

## 🚀 Run it locally

**Prerequisites:** Node.js 18+, a MongoDB database, and an LLM API key for the chat feature.

```bash
git clone https://github.com/TapanBoruah/HACKDAWN-ERROR_404.git
cd HACKDAWN-ERROR_404
```

**Backend:** copy `backend/.env.example` to `backend/.env` and fill it in:

```env
MONGO_URI=
JWT_SECRET=
PORT=5000
LLM_API_URL=
LLM_KEY=
```

```bash
cd backend
npm install
npm run dev
```

**Frontend:**

```bash
cd frontend
npm install
npm run dev      # http://localhost:5173
```

## 📸 Screenshots

_Add screenshots of the home page, a state guide, the eco map and the chatbot here._

<!-- ![Home](docs/home.png) -->

## 👥 Team

Built by **Team Error 404** at HackDawn, including [Tapan Boruah](https://github.com/TapanBoruah).
