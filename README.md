# TrustSphere — Trust Organization Management System

A professional frontend web application built with React JS for managing trust organization operations.

## Pages (8 total)
- **/** — Landing Page with live stats and branding
- **/dashboard** — Charts, stats overview, recent activity
- **/donations** — Full CRUD donation management
- **/beneficiaries** — Beneficiary records management  
- **/events** — Events with list/grid view toggle
- **/volunteers** — Volunteer team management
- **/search** — Cross-module search with date filter
- **/settings** — Dark/light mode, org profile, data reset

## Tech Stack
- React JS 18 + Vite
- React Router DOM v6
- Context API + useState/useEffect
- localStorage for persistence
- Recharts (bar + pie charts)
- Google Fonts (Playfair Display + DM Sans)

## Run Locally
```bash
npm install
npm run dev
```

## Deploy to Vercel
```bash
npm run build
# Upload dist/ to Vercel or connect GitHub repo
```

## Folder Structure
```
src/
├── components/   Layout, Sidebar, Modal
├── context/      AppContext (global CRUD state)
├── pages/        Landing, Dashboard, Donations, Beneficiaries, Events, Volunteers, Search, Settings
└── index.css     Design system
```
