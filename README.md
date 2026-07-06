# 🚍 SchoolBus Transport Hub

A real-time school bus fleet management dashboard built with React, TypeScript, and Vite. Monitor live trips, track attendance, manage students/drivers/vehicles/routes, and view an interactive fleet map — all in one place.

## ✨ Features

- **Live Dashboard** — Real-time stats, attendance bar, and live trip tracker with auto-updating every 3s
- **Interactive Map** — Leaflet-powered map with school marker, bus markers, and route polylines
- **Student Management** — List, filter, search, add, and toggle attendance status
- **Driver Directory** — Filter by status (active/off-duty/unavailable)
- **Fleet Overview** — Vehicle cards with operational/maintenance/idle status
- **Route Planner** — Expandable route details with stop-by-stop progress
- **Attendance Tracking** — Check-in stats with present/absent/pending breakdown
- **Notifications** — Real-time notification feed with auto-generated alerts
- **Settings** — Quick settings toggles (notifications, dark mode toggle)
- **Responsive Design** — Adapts from desktop to tablet to mobile
- **Animations** — Framer Motion page transitions, staggered list entries, hover lift effects

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 19 + TypeScript |
| Build Tool | Vite 8 |
| Routing | React Router v7 |
| Animations | Framer Motion 12 |
| Map | Leaflet + react-leaflet 5 |
| Styling | Plain CSS with custom properties |

## 🚀 Getting Started

### Prerequisites

- Node.js >= 20
- npm >= 10

### Installation

```bash
cd transport-conect
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Production Build

```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
transport-conect/
├── public/                     # Static assets (icons, favicon)
├── src/
│   ├── components/             # Reusable UI components
│   │   ├── AnimatedPage/       # Page transition variants
│   │   ├── AttendanceBar/      # Attendance summary card
│   │   ├── DriverCard/         # Driver list item
│   │   ├── Header/             # Dashboard header + live badge
│   │   ├── Icon/               # SVG icon system
│   │   ├── Layout/             # App shell wrapper
│   │   ├── LiveTripCard/       # Trip status card
│   │   ├── Map/                # Leaflet map overlay
│   │   ├── Modal/              # Reusable animated modal
│   │   ├── QuickActions/       # Quick action buttons
│   │   ├── RouteCard/          # Route list item
│   │   ├── Sidebar/            # Navigation sidebar
│   │   ├── Skeleton/           # Loading skeletons
│   │   ├── StatCard/           # Dashboard stat card
│   │   ├── StudentRow/         # Student list item
│   │   ├── Toast/              # Toast notification display
│   │   └── VehicleCard/        # Vehicle fleet card
│   ├── context/                # React context providers
│   │   └── ToastContext.tsx     # Toast notification system
│   ├── data/                   # Mock data & services
│   │   ├── mockData.ts          # Initial realistic dataset
│   │   ├── mockService.ts       # CRUD service layer
│   │   └── realtimeService.ts   # Simulated live updates
│   ├── hooks/                  # Custom React hooks
│   ├── pages/                  # Page components
│   │   ├── Attendance/
│   │   ├── Dashboard/
│   │   ├── Drivers/
│   │   ├── Notifications/
│   │   ├── Routes/
│   │   ├── Settings/
│   │   ├── Students/
│   │   └── Vehicles/
│   ├── types/                  # TypeScript interfaces
│   ├── App.tsx                 # Root with router + providers
│   ├── index.css               # Global styles
│   └── main.tsx                # Entry point
├── index.html                  # Vite entry HTML
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server with HMR |
| `npm run build` | Type-check + production build |
| `npm run preview` | Preview production build |
| `npm run lint` | Run oxlint |

## 🔮 Future Roadmap

- [ ] Backend API integration (swap `mockService` for real HTTP calls)
- [ ] Authentication & user roles
- [ ] Real-time WebSocket updates
- [ ] Push notifications
- [ ] Route optimization & live traffic overlay
- [ ] Historical analytics & reports

## 📄 License

MIT
