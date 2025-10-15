// import React from 'react';
import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoutes = ({children}) => {
  const user = useSelector((state) => state.userAuth);
  return user?.user?.user?.role === "user" ? children : <Navigate to='/user/login' />;
};

export default ProtectedRoutes;
