import React from "react";
import { NavLink, Outlet } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout, selectUser } from "../features/auth/authSlice";
import {
  toggleSidebar,
  toggleDarkMode,
  selectSidebarOpen,
  selectDarkMode,
} from "../features/ui/uiSlice";

export default function DashboardLayout() {
  const dispatch = useDispatch();
  const user = useSelector(selectUser);
  const sidebarOpen = useSelector(selectSidebarOpen);
  const darkMode = useSelector(selectDarkMode);

  return (
    <div className={darkMode ? "dark" : "light"}>
      <header
        style={{
          padding: "8px 16px",
          background: "#111827",
          color: "white",
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <span>NexSales Enterprise Dashboard</span>
        <span>
          {user && `Welcome, ${user.name} `}
          <button onClick={() => dispatch(toggleDarkMode())}>
            {darkMode ? "Light" : "Dark"}
          </button>
          <button onClick={() => dispatch(logout())}>Logout</button>
        </span>
      </header>

      <div style={{ display: "flex", minHeight: "calc(100vh - 48px)" }}>
        {sidebarOpen && (
          <aside
            style={{
              width: 220,
              borderRight: "1px solid #e5e7eb",
              padding: 16,
            }}
          >
            <button onClick={() => dispatch(toggleSidebar())}>
              Collapse Sidebar
            </button>
            <nav style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 8 }}>
              <NavLink to="inventory">Inventory</NavLink>
              <NavLink to="analytics">Analytics</NavLink>
            </nav>
          </aside>
        )}
        {!sidebarOpen && (
          <button
            style={{ margin: 8, height: 32 }}
            onClick={() => dispatch(toggleSidebar())}
          >
            Open Sidebar
          </button>
        )}

        <main style={{ flex: 1, padding: 16 }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
