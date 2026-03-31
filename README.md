# 🎫 Evently — Event Booking Platform

A modern, ticket-inspired event booking platform built with React, Vite, and Tailwind CSS. Discover events, RSVP instantly, and manage your bookings — all wrapped in a beautiful, festival-card UI with dark/light mode support.

## 📸 Screenshots

### Landing Page
![Landing Page](src/assets/screenshot-home.png)

### Event Discovery
![Event Discovery](src/assets/screenshot-events.png)

### Event Detail & Booking
![Event Detail](src/assets/screenshot-detail.png)

---

## ✨ Features

### 🏠 Landing Page
- **Hero section** with animated search, gradient typography, and quick category links
- **Featured events** grid with ticket-style cards
- **Browse by category** with emoji-labeled category cards
- **How It Works** section explaining the user journey
- **CTA banner** encouraging organizers to host events

### 🔍 Event Discovery
- **Full-text search** across titles, descriptions, locations, and tags
- **Category filtering** with animated pill buttons
- **Sort options**: Soonest, Most Popular, Newest
- **Free-only filter** toggle
- **Empty state** with friendly messaging
- **Responsive grid** layout (1–4 columns)

### 🎫 Event Detail Page
- **Full-bleed hero image** with gradient overlay
- **RSVP / Booking panel** with seat selection, pricing, and capacity bar
- **Booking confirmation** with unique reference codes
- **Event metadata** cards (date, time, location, venue)
- **Rich event descriptions** with organizer info
- **Share and save** buttons

### 🔐 Authentication
- **Login / Signup** with role-based registration
- **Three roles**: Attendee, Organizer, Admin
- **Demo accounts** for quick testing
- **Protected routes** for dashboards

### 📋 My Events (Attendee)
- **Upcoming / Past / Cancelled** tabs
- **Cancel RSVP** with one click
- **Booking reference codes** and event details
- **Empty states** with CTAs to explore events

### 🎪 Organizer Dashboard
- **Overview analytics** — total events, RSVPs, seats, revenue
- **Events list** with RSVP counts per event
- **RSVP management table** with export CSV and resend email
- **Event creation form** — title, description, category, location, schedule, capacity, pricing

### 🌗 Dark / Light Mode
- **System-aware toggle** in the navbar
- **Full dark theme** with matching ticket-card aesthetic
- **Persists** across sessions via localStorage

### 🎨 Design System
- **Ticket-inspired UI** with perforated edges, rounded cards, and physical-ticket aesthetics
- **Custom color palette**: Coral, Teal, Amber, Electric Blue on warm off-white
- **Typography**: Space Grotesk (display) + DM Sans (body)
- **Framer Motion** animations throughout — card hovers, page transitions, capacity bars
- **Fully responsive** — mobile, tablet, and desktop

---

## 🛠 Tech Stack

| Layer        | Technology                          |
|-------------|-------------------------------------|
| Framework   | React 18 + TypeScript               |
| Build       | Vite 5                              |
| Styling     | Tailwind CSS 3 + Design Tokens      |
| Animations  | Framer Motion                       |
| Routing     | React Router DOM 6                  |
| State       | React Context + localStorage        |
| Data        | TanStack Query (React Query)        |
| UI Library  | shadcn/ui (customized)              |
| Icons       | Lucide React                        |

---

## 📁 Project Structure

```
src/
├── assets/            # Event images & screenshots
├── components/
│   ├── ui/            # shadcn/ui base components
│   ├── Navbar.tsx     # Sticky navigation with auth & theme toggle
│   ├── Footer.tsx     # Site footer with links
│   ├── HeroSection.tsx # Landing page hero
│   ├── HowItWorks.tsx  # Step-by-step explainer
│   ├── EventCard.tsx   # Ticket-style event card
│   └── CategoryFilter.tsx # Animated category pills
├── contexts/
│   ├── AuthContext.tsx  # Authentication state & demo users
│   ├── ThemeContext.tsx # Dark/light mode toggle
│   └── BookingContext.tsx # Booking state & persistence
├── data/
│   └── events.ts      # Mock event data & helpers
├── pages/
│   ├── Index.tsx       # Landing page
│   ├── EventsPage.tsx  # Event discovery & search
│   ├── EventDetailPage.tsx # Event detail & RSVP
│   ├── AuthPage.tsx    # Login / Signup
│   ├── MyEventsPage.tsx # Attendee bookings
│   ├── OrganizerDashboard.tsx # Organizer management
│   └── NotFound.tsx    # 404 page
├── App.tsx             # Router & providers
├── index.css           # Design system tokens (light + dark)
└── main.tsx            # Entry point
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or bun

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd evently

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Demo Accounts

| Role       | Email              | Password  |
|------------|-------------------|-----------|
| Attendee   | alex@demo.com     | demo123   |
| Organizer  | sarah@demo.com    | demo123   |
| Admin      | admin@demo.com    | demo123   |

### Build for Production

```bash
npm run build
npm run preview
```

---

## 🎯 Roadmap

- [x] ~~Authentication~~ — Sign up, login, role-based access
- [x] ~~Organizer dashboard~~ — Create/edit events, manage RSVPs, analytics
- [x] ~~My Events~~ — Attendee booking history and cancellations
- [x] ~~Dark mode~~ — Light/dark theme toggle
- [ ] **Database** — PostgreSQL via Lovable Cloud for persistent data
- [ ] **Email confirmations** — RSVP confirmation emails with booking details
- [ ] **Admin panel** — User management, event moderation, platform stats
- [ ] **Waitlist** — Auto-waitlist when capacity is reached
- [ ] **Calendar integration** — Add to Google Calendar / Outlook / ICS
- [ ] **QR codes** — Generate booking QR codes for check-in
- [ ] **Image uploads** — Event hero images and galleries
- [ ] **Payment integration** — Stripe for paid tickets

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

Built with ❤️ using [Lovable](https://lovable.dev)
