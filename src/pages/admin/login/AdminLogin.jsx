import { useFormik } from "formik";
import { Eye, EyeOff, Lock, LogIn, Mail, User } from "lucide-react";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import * as Yup from "yup";
import { loginUser } from "../../../store/authSlice";

const AdminLogin = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [showPassword, setShowPassword] = useState(false);
  const { isLoading } = useSelector((state) => state.auth);

  const loginSchema = Yup.object().shape({
    email: Yup.string()
      .trim()
      .required("Email is required")
      .email("Email is invalid")
      .matches(/^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,10}$/, "Email is invalid"),
    password: Yup.string()
      .required("Password is required")
      .min(8, "Password must be at least 8 characters")
      .matches(/^[^\s]+$/, "Password must not contain spaces"),
  });

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: loginSchema,
    onSubmit: (values) => {
      dispatch(
        loginUser({ data: values, callback: (role) => {
          role==='user' ? navigate('/') : navigate('/dashboard')
        } })
      );
    },
  });

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="min-h-screen bg-[#FAFAF5] flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-sm overflow-hidden">
        {/* Header */}
        <div className="bg-primary p-5 text-center">
          <div className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-secondary mb-2">
            <User className="h-6 w-6 text-primary" />
          </div>
          <h2 className="text-lg font-bold text-white">Welcome Back</h2>
          <p className="text-sm text-secondary mt-1">Sign in to continue</p>
        </div>

        {/* Form */}
        <form onSubmit={formik.handleSubmit} className="p-6 space-y-5 overflow-y-auto max-h-[80vh]">
          <div className="space-y-1">
            <label
              htmlFor="email"
              className="text-xs font-medium text-gray-700 flex items-center gap-2"
            >
              <Mail className="h-4 w-4" />
              Email
            </label>
            <div className="relative">
              <input
                id="email"
                type="email"
                placeholder="e.g. john@mail.com"
                className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-200 outline-none text-sm"
                name="email"
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.errors.email && formik.touched.email && (
                <small className="text-red-500">{formik.errors.email}</small>
              )}
            </div>
          </div>

          <div className="space-y-1">
            <label
              htmlFor="password"
              className="text-xs font-medium text-gray-700 flex items-center gap-2"
            >
              <Lock className="h-4 w-4" />
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-200 outline-none text-sm"
                placeholder="••••••••"
                name="password"
                value={formik.values.password}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              <button
                type="button"
                onClick={togglePasswordVisibility}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-[#214842] focus:outline-none transition-colors duration-200"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4 text-[#214842]" />
                ) : (
                  <Eye className="h-4 w-4 text-[#214842]" />
                )}
              </button>
            </div>
              {formik.errors.password && formik.touched.password && (
                <small className="text-red-500">{formik.errors.password}</small>
              )}
          </div>

          <div className="flex justify-between text-xs">
            <a href="/forgot-password" className="text-primary hover:underline">
              Forgot password?
            </a>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex justify-center items-center gap-2 py-2 px-3 border border-transparent rounded-lg shadow-sm text-sm font-medium text-primary bg-secondary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors duration-200"
          >
            <LogIn className="h-4 w-4" />
            {isLoading ? 'Submitting...': 'Sign in'}
          </button>

          {/* <p className="text-xs text-gray-600 text-center">
            Don't have an account?{" "}
            <button
              type="button"
              onClick={() => navigate("/admin/signup")}
              className="text-primary font-medium hover:underline"
            >
              Sign up
            </button>
          </p> */}
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
