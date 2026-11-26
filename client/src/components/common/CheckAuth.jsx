
import React from "react";
import { Navigate, useLocation } from "react-router-dom";

const CheckAuth = ({ isAuthenticated, user, children }) => {
  const location = useLocation();
  const currentPath = location.pathname;

  // Allow unauthenticated users on authentication pages
  if (!isAuthenticated && currentPath.startsWith("/auth")) {
    return children;
  }

  // Redirect unauthenticated users from protected pages
  if (!isAuthenticated) {
    return <Navigate to="/auth/login" replace />;
  }

  // Redirect authenticated users away from login/register
  if (isAuthenticated && currentPath.startsWith("/auth")) {
    return <Navigate to="/shop/home" replace />;
  }

  // Prevent non-admin users from accessing admin routes
  if (
    isAuthenticated &&
    currentPath.startsWith("/admin") &&
    user?.role !== "admin"
  ) {
    return <Navigate to="/unauthPage" replace />;
  }

  return children;
};

export default CheckAuth;
