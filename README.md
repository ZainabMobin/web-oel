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
└── client/          # React + Vite frontend
    └── src/
        ├── components/  # ZenHome, ArcadeHome
        ├── App.jsx
        └── index.css
```

## Quick Start

### . Frontend (`client`)

```bash
cd client
npm install
npm run dev    # Runs React app on http://localhost:5173
```