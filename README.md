# ZESTORA — Next-Generation Smart Restaurant Platform

ZESTORA is a responsive, full-featured restaurant web application built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS**. It delivers an end-to-end digital dining workflow including menu discovery, dish customization, persistent cart & demo checkout, table reservations, order stage tracking, user profile management, and an administrative demo console.

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Tailwind CSS v4, Lucide React
- **Typography:** Playfair Display (serif headings), Plus Jakarta Sans (body), JetBrains Mono (tabular numerals)
- **Persistence:** Client-side `localStorage` for cart, favorites, recently viewed dishes, demo bookings, demo orders, menu edits, theme, and language
- **PWA Structure:** Web App Manifest (`/public/manifest.webmanifest`) and SVG brand icon (`/public/favicon.svg`)

---

## Project Structure

```text
├── index.html
├── metadata.json
├── package.json
├── public/
│   ├── favicon.svg
│   └── manifest.webmanifest
└── src/
    ├── App.tsx
    ├── index.css
    ├── main.tsx
    ├── assets/images/          # Generated culinary & interior photography
    ├── components/
    │   ├── DishCard.tsx        # Uniform dish card with favorites & quick add
    │   ├── DishVisual.tsx      # Image + custom culinary SVG fallback renderer
    │   ├── Footer.tsx          # Opening hours, navigation, theme & language controls
    │   ├── Navbar.tsx          # Responsive top navigation bar + mobile drawer
    │   ├── SearchModal.tsx     # Instant keyboard-accessible dish search (Ctrl/Cmd+K)
    │   └── ToastContainer.tsx  # Non-blocking action notifications
    ├── context/
    │   └── AppContext.tsx      # Central application state & localStorage persistence
    ├── data/
    │   └── initialData.ts      # Seed catalog (14 dishes across 6 categories), offers & reviews
    ├── i18n/
    │   └── translations.ts     # Multi-language text architecture (EN, ES, FR)
    ├── pages/
    │   ├── HomePage.tsx        # Hero, signature dishes, story, categories, offers, reviews, newsletter
    │   ├── MenuPage.tsx        # Search, category tabs, dietary filters, sorting, recommendations
    │   ├── FoodDetailsPage.tsx # Ingredients, portion sizing, toppings & dynamic pricing
    │   ├── CartPage.tsx        # Quantity controls, coupon codes, tax & delivery calculations
    │   ├── CheckoutPage.tsx    # Validated delivery details & honest demo payment selection
    │   ├── ReservationPage.tsx # Date, time, seating selector & duplicate booking prevention
    │   ├── TrackingPage.tsx    # 5-stage order tracker with simulated stage progression
    │   ├── ProfilePage.tsx     # Demo auth, profile editor, saved addresses, favorites & history
    │   ├── AboutPage.tsx       # Restaurant history, sourcing pillars, chef profile & gallery
    │   ├── ContactPage.tsx     # Validated inquiry form, hours & map integration placeholder
    │   └── AdminPage.tsx       # Simulated admin console for dishes, orders, bookings & offers
    └── types/
        └── index.ts            # TypeScript interfaces
```

---

## Running Locally

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Start the development server (port 3000):**
   ```bash
   npm run dev
   ```
3. **Type-check and build for production:**
   ```bash
   npm run lint
   npm run build
   ```

---

## Completed Features (Working Frontend Demo)

- **Home Page:** Full-width hero photography, featured dishes, restaurant story, 6 browsable categories, promotional offers with copyable coupon codes (`ZEST20`, `WELCOME10`, `CHEF15`), guest reviews, and validated newsletter subscription.
- **Interactive Menu & Search:** Live text search (`Cmd/Ctrl + K` modal & inline menu search), category tabs, price/popularity/prep-time sorting, Vegetarian/Vegan/Spicy/In-Stock filters, smart palate recommendations, and recently viewed dishes.
- **Food Details & Customizer:** Portion sizes (Regular / Large), extra cheese, dish-specific toppings, kitchen instructions, and dynamic unit/total pricing.
- **Shopping Cart & Demo Checkout:** `localStorage` cart persistence, coupon validation, 8.5% tax and free delivery threshold ($50+), form validation, saved address quick-fill, and demo payment modes without storing card credentials.
- **Table Reservations:** Date, time slot, party size, and seating preference with duplicate-booking detection and unique demo reference codes (`ZST-RES-XXXX`).
- **Order Tracking:** 5 realistic stages (`Order placed` → `Delivered`) with Order ID lookup and simulated stage progression.
- **User Profile:** Demo sign-in/sign-out, editable guest profile, saved addresses CRUD, wishlist favorites, and order/reservation history.
- **Admin Dashboard (Simulated):** Live demo KPIs, dish creation/editing/deletion/availability toggling, order status updates, reservation status updates, promotional offer publishing, and contact message inbox.
- **Accessibility & Personalization:** Light/Dark mode toggle, EN/ES/FR language selector, keyboard navigation, and reduced-motion support.

---

## Planned Future Integrations (Not Connected in Frontend Demo)

- **Backend API & Database:** Express.js + PostgreSQL / Cloud SQL or Firebase Firestore for multi-device persistence and server-side RBAC for admin routes.
- **Authentication:** Production OAuth / session-based authentication.
- **Payment Gateway:** Stripe or Razorpay server-verified payment intents.
- **Maps & Location:** Google Maps JavaScript API embed for interactive directions.
- **Notifications & Kitchen Ops:** Transactional email/WhatsApp order confirmations, POS integration, real-time inventory sync, loyalty points, and multi-branch routing.
