# Travelgram — Location-Based Travel Threads

A **city-first, location-based social networking platform for travellers**, inspired by the clean, conversational design of **Threads by Instagram**.

Travelgram organizes real-time travel experiences, local recommendations, and roadside assistance by **city** and **travel category**, helping explorers discover verified routes, street food, stays, break stops, and emergency help points.

---

## Key Features

- **City-First Feed Architecture**
  - Switch seamlessly between curated Indian travel hubs (**Meerut**, **Manali**, **Rishikesh**, **Goa**, **Delhi**, **Jaipur**) or use the City Selector & GPS-style locator.
  - Every post is scoped to its city and tagged with a specific spot/landmark so you can filter down to individual places.
- **Dual-Branch Feeds**
  - **Global City Branch**: Community-wide threads from travellers and local guides in the selected city.
  - **User & Creator Branch**: Curated posts from travel creators and personal creator feeds.
- **5 Travel Categories**
  - 🚗 **Travelling** — Routes, scenic drives, heritage walks, and viewpoints
  - 🍜 **Food Places** — Local specialities, street food hubs, and cafes
  - 🏨 **Rest / Hotels** — Stays, homestays, hostels, and highway motels
  - ☕ **Break Points** — Highway dhabas, tea stalls, and rest breathers
  - 🆘 **Help Points** — 24/7 fuel, repair, hospitals, and emergency assistance *(includes mandatory community safety disclaimer)*
- **Interactive Thread Composer**
  - Create new threads via the `+` action or the inline *"Start a travel thread..."* prompt with branch selection, category pills, spot tagging, optional title, image URL preview, and practical traveller tips.
- **Threads-Style Engagement**
  - Like, save/bookmark, repost, copy thread link, report thread, and expand inline replies with the signature vertical thread hairline connector.
- **City Spots Radar & Views**
  - **Radar Modal**: Quick overview of popular spots in the active city.
  - **Explore / Search**, **Activity** notifications, and **Profile** views.
- **Dark & Daylight (Light) Mode**
  - Full theme toggle between Obsidian Dark Mode and crisp Daylight Mode using Tailwind CSS v4 custom variants and CSS variables.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | React 19 + TypeScript |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) |
| Build Tool | Vite 8 |
| Icons | Lucide React |
| Fonts | Plus Jakarta Sans & JetBrains Mono |

---

## Project Structure

```text
travelgram/
├── .gitignore
├── README.md
└── frontend/
    ├── index.html
    ├── package.json
    ├── tsconfig.json
    ├── vite.config.ts
    └── src/
        ├── App.tsx
        ├── main.tsx
        ├── index.css
        ├── types/
        │   └── index.ts
        ├── data/
        │   └── mockData.ts
        └── components/
            ├── ActivityView.tsx
            ├── CitySelectorModal.tsx
            ├── ExploreView.tsx
            ├── Header.tsx
            ├── LocationRadarModal.tsx
            ├── Navigation.tsx
            ├── NewThreadModal.tsx
            ├── ProfileView.tsx
            ├── ReportModal.tsx
            ├── ThreadCard.tsx
            ├── ThreadReply.tsx
            └── TravelgramLogo.tsx
```

---

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation & Development

```bash
git clone https://github.com/kumarigarima09/travelgram.git
cd travelgram/frontend
npm install
npm run dev
```

The app will start on **http://localhost:5175**.

### Production Build

```bash
cd travelgram/frontend
npm run build
```

---

## Academic Context

Developed as a **B.Tech. ECE (MIET Meerut)** academic project exploring location-scoped social networking, community safety safeguards for emergency help points, and modern responsive UI engineering.
