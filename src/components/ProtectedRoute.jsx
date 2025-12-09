import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectIsAuthenticated } from "../features/auth/authSlice";

export default function ProtectedRoute() {
  const isAuthed = useSelector(selectIsAuthenticated);
  if (!isAuthed) {
    return <Navigate to="/login" replace />;
  }
  return <Outlet />;
}
