# VoltFlow: Dual-Mode MERN Stack Store (Zen & Arcade)

A full-stack **MERN (MongoDB, Express, React, Node.js)** gaming peripherals store built to reconcile two conflicting design requirements:
- **Zen Mode:** Clean, minimalist, light pastel UI with Home, Catalog, and Checkout popup.
- **Arcade Mode:** Dark, vibrant, gamified UI with Home, Catalog, Volt Wallet, Loyalty Badges, Discount Redemption (1,000 Volts = 10% off), and Checkout popup.


### Lab Requirements & Design Rationale
- Contrasting themes: Zen and Arcade modes
- Creative context: user themes on an electronic store dealing wtih general customers, and dedicated gamers with high spec equipment requirements.
- Gamification: buying perks and point-based system based on products bought.
- Item list management: In memory management on React and backend use of MongoDB models for persistent storage
- Responsive design: Media queries in index.css file caters to responsive-ness

## Project Structure
```
voltflow-mern/
├── wireframes
├── server/          # Node.js + Express + MongoDB (Mongoose) API
│   ├── models/      # Product, User (Volt Wallet & Badges), Order schemas
│   ├── seed.js      # Seeds the 4 products & demo student user (1,250 Volts)
│   └── server.js    # Express REST API (with in-memory fallback if MongoDB is offline)
└── client/          # React + Vite frontend
    └── src/
        ├── components/  # ZenHome, ZenCatalog, ZenCheckoutModal, ArcadeHome, ArcadeCatalog, ArcadeCheckoutModal, ProductArt
        ├── App.jsx
        └── index.css
```

## Quick Start

### 1. Backend (`server`)
```bash
cd server
npm install
# Optional: create .env with MONGO_URI=mongodb://127.0.0.1:27017/voltflow
npm run seed   # Seeds MongoDB with products & demo user (1,250 Volts)
npm start      # Runs API on http://localhost:5000
```
*Note: If MongoDB is not running locally, the server automatically falls back to an in-memory store with the exact same products and demo wallet (`1,250 Volts`) so the app works immediately.*

### 2. Frontend (`client`)

```bash
cd client
npm install
npm run dev    # Runs React app on http://localhost:5173
```

## API Endpoints
- `GET /api/products` — List all products (supports `?category=` and `?search=`)
- `GET /api/user` — Get demo student's Volt Wallet, badges, and total orders
- `POST /api/orders` — Place a demo order (calculates subtotal, optional 1,000 Volts = 10% discount, awards earned Volts + bonus for 2+ items, updates loyalty badges)
