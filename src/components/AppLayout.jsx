import React from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar.jsx";
import Navbar from "./Navbar.jsx";

const TITLES = {
  "/app": "Overview",
  "/app/transactions": "Transactions",
  "/app/budgets": "Budgets",
  "/app/reports": "Reports",
  "/app/settings": "Settings",
};

export default function AppLayout() {
  const { pathname } = useLocation();
  const title = TITLES[pathname] || "WealthPath";

  return (
    <div className="flex min-h-screen bg-ink bg-grain">
      <Sidebar />
      <div className="flex min-h-screen flex-1 flex-col">
        <Navbar title={title} />
        <main className="flex-1 px-5 py-6 lg:px-8 lg:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
