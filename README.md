# ☕ BREW & BEAN — Artisanal Full-Stack Coffee Experience

[![Production Status](https://img.shields.io/badge/Production-Live-success?style=for-the-badge&logo=vercel)](https://brew-and-bean-seven.vercel.app)
[![Backend](https://img.shields.io/badge/Database-Supabase_PostgreSQL-3ECF8E?style=for-the-badge&logo=supabase)](https://supabase.com)
[![Frontend](https://img.shields.io/badge/Frontend-React_18_+_Vite-61DAFB?style=for-the-badge&logo=react)](https://vitejs.dev)
[![Styling](https://img.shields.io/badge/Styling-Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com)
[![Animations](https://img.shields.io/badge/Animations-Framer_Motion-black?style=for-the-badge&logo=framer)](https://motion.dev)

A modern full-stack web application for an artisanal coffee house. Features an award-winning creative aesthetic, server-verified checkout, real-time patron order tracking, and an executive administration dashboard.

---

## 🌟 Live Application
- **Primary Production URL**: [https://brew-and-bean-seven.vercel.app](https://brew-and-bean-seven.vercel.app)
- **Alternative Edge Alias**: [https://brew-and-bean-praveena15.vercel.app](https://brew-and-bean-praveena15.vercel.app)

---

## 🚀 Key Features

### 🛍️ Customer Experience
- **Interactive Artisanal Menu**: Dynamically served from Supabase PostgreSQL with tasting notes, roast intensity, and availability badges.
- **Server-Verified Checkout**: Anti-tampering price validation prevents client-side manipulation by confirming unit prices directly against database records before generating orders.
- **Patron Portal & Order Tracking**: Instant order status notifications powered by Supabase Realtime WebSocket channels (`Pending` ➔ `Confirmed` ➔ `Preparing` ➔ `Ready` ➔ `Out for Delivery` ➔ `Delivered`).
- **Authentication**: Email/Password authentication, user registration, persistent sessions, and profile management.

### ☕ Operations & Admin Console
- **Executive Analytics**: Real-time business KPIs (Gross Revenue, Total Orders, Patron Directory count, and Menu Volume).
- **Menu Management**: Full CRUD capabilities with integrated image uploads to Supabase Storage (`product-images`).
- **Live Order Control**: Status updating workflow allowing baristas to transition orders in real time.
- **Review Moderation**: Moderate customer reviews and ratings directly from the control panel.

---

## 🏗️ Architecture & Database Design

### Database Tables (PostgreSQL with Row Level Security)
1. **`profiles`**: User profiles with Role-Based Access Control (`customer` / `admin`), auto-provisioned via a database trigger on `auth.users`.
2. **`products`**: Real-time coffee catalog with category filters, tasting notes, prices, and stock flags.
3. **`orders`**: Transactional order records with unique human-readable tracking codes (e.g. `BNB-749201`).
4. **`order_items`**: Line items linked to products and orders with price snapshots.
5. **`reviews`**: Community ratings and feedback.
6. **`contact_messages`**: Inquiries and table bookings.

### Supabase Storage Buckets
- `product-images`: Public read; Admin-only write.
- `cafe-gallery`: Cafe ambiance and interior visual assets.
- `customer-avatars`: User avatars with owner write permissions.

---

## 💻 Local Development Setup

### 1. Prerequisites
- Node.js 18+
- npm or pnpm
- Supabase Account

### 2. Clone and Install
```bash
git clone https://github.com/praveenajayabalan-png/brew-and-bean.git
cd brew-and-bean
npm install
```

### 3. Environment Variables
Create a `.env` file in the root directory (see `.env.example`):
```env
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-publishable-key
```

### 4. Run Locally
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 5. Production Build
```bash
npm run build
```

---

## 🛡️ Security Best Practices
- **No Privileged Keys in Frontend**: Client code exclusively uses the safe `anon` key.
- **Row Level Security (RLS)**: Enforced across all tables so users cannot view or manipulate other patrons' data.
- **Sanitized Inputs & Server Validation**: All checkout totals, taxes, and prices are computed from verified database records.

---

## 📄 License
This project is licensed under the MIT License.
