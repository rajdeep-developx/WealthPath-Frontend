# WealthPath — Frontend

React + Tailwind CSS frontend for the WealthPath personal finance tracker.

## Setup

```bash
npm install
npm run dev
```

The app expects a backend REST API at `VITE_API_URL` (defaults to `http://localhost:5000/api`)
exposing routes like:

- `POST /auth/register`, `POST /auth/login`, `GET /auth/me`
- `PUT /auth/profile`, `PUT /auth/password`
- `GET/POST/DELETE /transactions`
- `GET/POST /budgets`
- `GET /reports/trend`, `GET /reports/by-category`, `GET /reports/monthly`

Until the backend is connected, every page falls back to demo data so the UI
remains fully explorable.

## Structure

```
src/
  api/api.js               axios instance + auth token interceptor
  context/AuthContext.jsx  login/register/session state
  components/              Sidebar, Navbar, StatCard, TransactionRow,
                            BudgetProgress, Modal, AddTransactionModal
  pages/                   Login, Register, Dashboard, Transactions,
                            Budgets, Reports, Settings
  utils/format.js          currency/date formatting, category colors
```
