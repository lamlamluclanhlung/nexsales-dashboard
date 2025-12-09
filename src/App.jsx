import React, { Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./routes/LoginPage";
import DashboardLayout from "./routes/DashboardLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import ToastContainer from "./components/ToastContainer";

const AnalyticsPage = React.lazy(() => import("./routes/AnalyticsPage"));

function AnalyticsFallback() {
  return <p>Loading analytics...</p>;
}

export default function App() {
  return (
    <>
      <ToastContainer />
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<LoginPage />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<DashboardLayout />}>
            {/* default: inventory */}
            <Route index element={<Navigate to="inventory" replace />} />
            <Route
              path="analytics"
              element={
                <Suspense fallback={<AnalyticsFallback />}>
                  <AnalyticsPage />
                </Suspense>
              }
            />
            <Route
              path="inventory"
              element={React.createElement(
                React.lazy(() => import("./routes/InventoryPage"))
              )}
            />
          </Route>
        </Route>

        <Route path="*" element={<p>Not Found</p>} />
      </Routes>
    </>
  );
}
