<div align="center">

<img src="./client/public/favicon-512.png" alt="Notely.AI Logo" width="110" />

# Notely.AI

**AI-Powered Smart Study Notes Generator**

Generate structured, exam-ready notes with Markdown, LaTeX math, Mermaid diagrams, interactive charts, and instant PDF export — powered by Google Gemini.

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Node.js](https://img.shields.io/badge/Node.js-Express_5-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Gemini AI](https://img.shields.io/badge/Google-Gemini_AI-4285F4?style=for-the-badge&logo=google&logoColor=white)](https://ai.google.dev/)
[![Razorpay](https://img.shields.io/badge/Razorpay-Payments-0C2451?style=for-the-badge&logo=razorpay&logoColor=white)](https://razorpay.com/)

[Features](#-features) • [Architecture](#-architecture) • [Tech Stack](#-tech-stack) • [Project Structure](#-project-structure) • [Getting Started](#-getting-started) • [API Endpoints](#-api-endpoints) • [Deployment](#-deployment)

</div>

---

## ✨ Features

- **🤖 AI-Generated Notes** — Enter any topic along with your **class level** and **exam type** to generate tailored, structured study notes using Google Gemini.
- **⚡ Revision Mode** — Toggle concise revision-focused notes for quick last-minute exam prep.
- **📐 Rich Formatting & Math** — Renders GitHub-Flavored Markdown (`remark-gfm`) and LaTeX equations (`remark-math` + `rehype-katex` + `katex`).
- **📊 Diagrams & Charts** — Optionally include **Mermaid** flowcharts/diagrams and **Recharts** data visualizations right inside your notes.
- **📄 Export to PDF** — Download your generated notes as clean, shareable PDFs powered by `html2canvas-pro` and `jspdf`.
- **🔐 Google Authentication** — One-click Google Sign-In via Firebase Authentication with HTTP-only JWT session cookies.
- **🗂️ Notes History** — Automatically saves generated notes to MongoDB so you can revisit any past note anytime.
- **💳 Credit System & Payments** — Each note generation costs **10 credits**. Top up securely with **Razorpay** (Starter, Student, and Pro plans) with server-side HMAC signature verification and atomic MongoDB transactions to prevent double-crediting.

---

## 🏗️ Architecture

```mermaid
flowchart LR
    User([User])

    subgraph Client["Frontend: React + Vite (Render)"]
        UI["UI and Redux store"]
        Render["Mermaid, Recharts, PDF export"]
    end

    subgraph Server["Backend: Node + Express (Render)"]
        Auth["Auth"]
        Notes["Notes"]
        Pay["Payments"]
    end

    DB[("MongoDB")]
    Firebase["Firebase Auth"]
    Gemini["Google Gemini API"]
    Razorpay["Razorpay"]

    User --> UI
    UI --> Render
    UI -->|Google sign-in| Firebase
    UI -->|Checkout| Razorpay
    UI -->|HTTPS + JWT cookie| Server

    Auth --> DB
    Notes -->|Prompt| Gemini
    Notes -->|Save notes, deduct credits| DB
    Pay -->|Create order, check payment| Razorpay
    Pay -->|Record payment, add credits| DB
```

---

## 🛠️ Tech Stack

### Frontend (`client/`)
- **Framework:** React 19, Vite 8
- **Styling:** Tailwind CSS 4, Framer Motion (`motion`), React Icons
- **State & Routing:** Redux Toolkit, React Router DOM 7
- **Content Rendering:** `react-markdown`, `remark-gfm`, `remark-math`, `rehype-katex`, `katex`, `mermaid`, `recharts`
- **PDF Export:** `html2canvas-pro`, `jspdf`
- **Auth & HTTP:** Firebase Auth (Google Sign-In), Axios

### Backend (`server/`)
- **Runtime & Framework:** Node.js, Express 5
- **Database:** MongoDB with Mongoose
- **Authentication:** JSON Web Tokens (`jsonwebtoken`), `cookie-parser`, CORS
- **AI Engine:** Google Gemini API
- **Payments:** Razorpay SDK + Node `crypto` HMAC-SHA256 verification

---

## 💳 Credit Plans

| Plan | Price (INR) | Credits | Notes (~10 credits each) |
| :--- | :---: | :---: | :---: |
| **Starter** | ₹100 | 50 | 5 notes |
| **Student** | ₹250 | 150 | 15 notes |
| **Pro** | ₹500 | 350 | 35 notes |

---

## 📁 Project Structure

```text
Notely/
├── client/                     # React + Vite frontend
│   ├── public/
│   │   └── favicon-512.png     # App logo & favicon
│   ├── src/
│   │   ├── pages/              # Home, Auth, Notes, History, Pricing
│   │   ├── services/           # API helpers
│   │   ├── utils/              # Firebase config & utilities
│   │   └── App.jsx             # Routes & serverUrl config
│   └── package.json
├── server/                     # Node.js + Express backend
│   ├── controllers/            # Auth, User, Notes, Generate, Payment
│   ├── middleware/             # JWT auth middleware (isAuth)
│   ├── models/                 # User, Notes, Payment schemas
│   ├── routes/                 # Express route modules
│   ├── services/               # Gemini AI service
│   ├── utils/                  # DB connection, JWT token, prompt builder
│   ├── index.js                # Server entry point
│   └── package.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended)
- [MongoDB Atlas](https://www.mongodb.com/atlas) (or local MongoDB)
- [Google Gemini API Key](https://ai.google.dev/)
- [Firebase Project](https://console.firebase.google.com/) with Google Sign-In enabled
- [Razorpay Account](https://razorpay.com/) (test or live keys)

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/Notely.git
cd Notely
```

### 2. Setup the Backend (`server/`)

```bash
cd server
npm install
```

Create a `server/.env` file:

```env
PORT=3000
MONGO_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
CLIENT_URL=http://localhost:5173
```

Start the server:

```bash
npm run dev
```

### 3. Setup the Frontend (`client/`)

Open a new terminal:

```bash
cd client
npm install
```

Create a `client/.env` file:

```env
VITE_FIREBASE_APIKEY=your_firebase_api_key
VITE_RAZORPAY_KEY_ID=your_razorpay_key_id
VITE_SERVER_URL=http://localhost:3000
```

Start the dev server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

---

## 🔌 API Endpoints

| Method | Endpoint | Auth | Description |
| :--- | :--- | :---: | :--- |
| `GET` | `/` | No | Health check |
| `POST` | `/api/auth/google` | No | Sign in / register with Google & set JWT cookie |
| `GET` | `/api/auth/logout` | No | Clear auth cookie |
| `GET` | `/api/user/currentuser` | Yes | Get authenticated user profile & credits |
| `POST` | `/api/notes/generate-notes` | Yes | Generate AI notes via Gemini (costs 10 credits) |
| `GET` | `/api/notes/getnotes` | Yes | List all notes created by the user |
| `GET` | `/api/notes/:id` | Yes | Fetch a single note by ID |
| `POST` | `/api/create-order` | Yes | Create a Razorpay payment order |
| `POST` | `/api/verify-payment` | Yes | Verify payment signature & add credits atomically |

---

## 🌐 Deployment

### Backend (Render Web Service)
- **Root Directory:** `server`
- **Build Command:** `npm install`
- **Start Command:** `npm start`
- Set all variables from `server/.env`, with `CLIENT_URL` pointing to your deployed frontend URL.

### Frontend (Render Static Site)
- **Root Directory:** `client`
- **Build Command:** `npm install && npm run build`
- **Publish Directory:** `dist`
- Add `VITE_FIREBASE_APIKEY`, `VITE_RAZORPAY_KEY_ID`, and `VITE_SERVER_URL` in Environment Variables.
- Add a **Redirect/Rewrite** rule: `/*` → `/index.html` (**Rewrite**) so React Router routes work on page refresh.
- Add your deployed frontend domain to **Firebase Console → Authentication → Settings → Authorized domains**.

---

## 📜 License

This project is licensed under the **ISC License**.

<div align="center">

Made with ❤️ for smarter studying — **Notely.AI**

</div>

