import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/images/logo/terpwatch.svg";

const NotFound = () => (
  <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
    <img src={logo} alt="Not Found" className="w-32 h-32 mb-6 animate-bounce" />
    <h1 className="text-5xl font-extrabold text-primary mb-4">404</h1>
    <h2 className="text-2xl font-bold text-gray-800 mb-2">Page Not Found</h2>
    <p className="text-gray-500 mb-6 text-center max-w-md">
      Oops! The page you are looking for does not exist or has been moved.<br />
      Please check the URL or return to the homepage.
    </p>
    <Link to="/" className="px-6 py-3 bg-primary text-white rounded-full font-semibold shadow hover:bg-secondary transition-colors">
      Go to Homepage
    </Link>
  </div>
);

export default NotFound; 