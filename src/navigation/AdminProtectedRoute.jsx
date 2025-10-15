import React from "react";
import { useSelector } from "react-redux";
import { Navigate, Outlet, useLocation } from "react-router-dom";

const AdminProtectedRoute = () => {
  const location = useLocation();
  const user = useSelector((state) => state.auth.user);
  console.log({user});
  
  const checkToken = location.pathname === "/admin/login" && !!user;
  if (checkToken) {
    return <Navigate to="/dashboard" />;
  }
  return  user?.user?.role === 'admin' || user?.user?.role === 'super-admin' ? <Outlet /> : <Navigate to="/admin/login" />;

  // return <Outlet />;
};

export default AdminProtectedRoute;
