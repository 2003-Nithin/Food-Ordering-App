# 🔥 Crave — Food Ordering App

A modern, production-ready food ordering application built with **React + Vite**. Features a warm editorial aesthetic, smooth animations, and a complete end-to-end ordering flow.

![Crave App Preview](https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1200&q=80)

## ✨ Features

- **Discover Page** — Browse restaurants with category filtering, search, and sorting
- **Restaurant Menu** — Full menu with item customization and cart controls
- **Cart** — Real-time cart management with quantity controls, price breakdown, and checkout
- **Orders** — Order history with live status indicators
- **Responsive** — Mobile-first design that works beautifully on all screen sizes

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 18 |
| Routing | React Router DOM v6 |
| State | Context API + useReducer |
| Styling | CSS Modules |
| Build | Vite 5 |

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 18
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/crave-food-ordering.git

# Navigate to project
cd crave-food-ordering

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Fixed navigation with cart badge
│   ├── Navbar.module.css
│   ├── RestaurantCard.jsx  # Restaurant listing card
│   ├── RestaurantCard.module.css
│   ├── MenuItem.jsx        # Menu item with quantity controls
│   └── MenuItem.module.css
├── context/
│   └── CartContext.jsx     # Global cart state management
├── data/
│   └── restaurants.js      # Mock restaurant & menu data
├── pages/
│   ├── Home.jsx            # Discover / browse page
│   ├── Home.module.css
│   ├── Restaurant.jsx      # Restaurant detail + menu
│   ├── Restaurant.module.css
│   ├── Cart.jsx            # Cart + checkout page
│   ├── Cart.module.css
│   ├── Orders.jsx          # Order history page
│   └── Orders.module.css
├── App.jsx                 # Root with routing setup
├── main.jsx                # React entry point
└── index.css               # Global styles + design tokens
```

## 🎨 Design System

The app uses CSS custom properties for a consistent design language:

```css
--ember: #E85D26      /* Primary / CTA */
--charcoal: #1C1C1E   /* Text / Dark elements */
--cream: #FDF8F0      /* Background */
--sage: #7A9E7E       /* Success / Accents */
--gold: #D4A853       /* Ratings */
```

Fonts: **Playfair Display** (display) + **DM Sans** (body)

## 🔌 Extending the App

### Adding Real Backend
Replace mock data in `src/data/restaurants.js` with API calls:

```js
// src/hooks/useRestaurants.js
export function useRestaurants() {
  const [data, setData] = useState([])
  useEffect(() => {
    fetch('/api/restaurants').then(r => r.json()).then(setData)
  }, [])
  return data
}
```

### Suggested Additions
- 🔐 User authentication (Firebase / Supabase)
- 📍 Google Maps delivery tracking
- 💳 Stripe payment integration
- 🔔 Real-time order status with WebSockets
- ⭐ Review & ratings system

## 📄 License

MIT © 2026
