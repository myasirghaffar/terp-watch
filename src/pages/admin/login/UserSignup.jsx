"use client"

import { useFormik } from "formik"
import { Eye, EyeOff, Lock, UserPlus, Mail, User } from "lucide-react"
import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import * as Yup from "yup"
import { registerUser } from "../../../store/userAuthSlice"
// import { registerUser } from "../../../store/authSlice"

const UserSignup = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { isLoading } = useSelector((state) => state.auth);

  const signupSchema = Yup.object().shape({
    email: Yup.string().trim()
      .required("Email is required")
      .email("Email is invalid")
      .matches(/^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,10}$/, "Email is invalid"),
    password: Yup.string()
      .required("Password is required")
      .min(8, "Password must be at least 8 characters")
      .matches(/^[^\s]+$/, "Password must not contain spaces"),
      username: Yup.string()
      .required("Full Name is required")
      .min(3, "Name must be at least 3 characters"),
    confirmPassword: Yup.string()
      .required("Please confirm your password")
      .oneOf([Yup.ref("password")], "Passwords must match"),
  });

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
      username: "",
      confirmPassword: "",
    },
    validationSchema: signupSchema,
    onSubmit: (values) => {
      console.log("Form submitted with values:", values);
      // Remove confirmPassword before sending to API
      const { confirmPassword, ...userData } = values;
      dispatch(
        registerUser({ data: userData, callback: () => navigate("/user/login") })
      );
    },
  });

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };

  return (
    <div className="min-h-screen bg-[#FAFAF5] flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
        <div className="bg-primary p-6 text-center">
          <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-secondary mb-2">
            <User className="h-8 w-8 text-primary" />
          </div>
          <h2 className="text-2xl font-bold text-white">Create Account</h2>
          <p className="text-secondary mt-1">Sign up to get started</p>
        </div>

        <form onSubmit={formik.handleSubmit} className="p-8 space-y-6">
          {/* <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label
                htmlFor="firstName"
                className="text-sm font-medium text-gray-700 flex items-center gap-2"
              >
                <User className="h-4 w-4" />
                First Name
              </label>
              <div className="relative">
                <input
                  id="firstName"
                  type="text"
                  placeholder="John"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-200 outline-none"
                  name="firstName"
                  value={formik.values.firstName}
                  onChange={formik.handleChange}
                />
                {formik.errors.firstName && formik.touched.firstName && (
                  <small className="text-red-500">
                    {formik.errors.firstName}
                  </small>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="lastName"
                className="text-sm font-medium text-gray-700 flex items-center gap-2"
              >
                <User className="h-4 w-4" />
                Last Name
              </label>
              <div className="relative">
                <input
                  id="lastName"
                  type="text"
                  placeholder="Doe"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-200 outline-none"
                  name="lastName"
                  value={formik.values.lastName}
                  onChange={formik.handleChange}
                />
                {formik.errors.lastName && formik.touched.lastName && (
                  <small className="text-red-500">
                    {formik.errors.lastName}
                  </small>
                )}
              </div>
            </div>
          </div> */}

          <div className="space-y-2">
            <label
              htmlFor="email"
              className="text-sm font-medium text-gray-700 flex items-center gap-2"
            >
              <Mail className="h-4 w-4" />
              Email
            </label>
            <div className="relative">
              <input
                id="email"
                type="email"
                placeholder="e.g. john@mail.com"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-200 outline-none"
                name="email"
                value={formik.values.email}
                onChange={formik.handleChange}
              />
              {formik.errors.email && formik.touched.email && (
                <small className="text-red-500">{formik.errors.email}</small>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="fullname"
              className="text-sm font-medium text-gray-700 flex items-center gap-2"
            >
              <User className="h-4 w-4" />
              Full Name
            </label>
            <div className="relative">
              <input
                id="fullname"
                type="text"
                placeholder="e.g. John Doe"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-200 outline-none"
                name="username"
                value={formik.values.username}
                onChange={formik.handleChange}
              />
              {formik.errors.username && formik.touched.username && (
                <small className="text-red-500">{formik.errors.username}</small>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="password"
              className="text-sm font-medium text-gray-700 flex items-center gap-2"
            >
              <Lock className="h-4 w-4" />
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-200 outline-none"
                placeholder="••••••••"
                name="password"
                value={formik.values.password}
                onChange={formik.handleChange}
              />
              <button
                type="button"
                onClick={togglePasswordVisibility}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-[#214842] focus:outline-none transition-colors duration-200"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <EyeOff className="h-5 w-5 text-[#214842]" />
                ) : (
                  <Eye className="h-5 w-5 text-[#214842]" />
                )}
              </button>
            </div>
              {formik.errors.password && formik.touched.password && (
                <small className="text-red-500">{formik.errors.password}</small>
              )}
          </div>

          <div className="space-y-2">
            <label
              htmlFor="confirmPassword"
              className="text-sm font-medium text-gray-700 flex items-center gap-2"
            >
              <Lock className="h-4 w-4" />
              Confirm Password
            </label>
            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-200 outline-none"
                placeholder="••••••••"
                name="confirmPassword"
                value={formik.values.confirmPassword}
                onChange={formik.handleChange}
              />
              <button
                type="button"
                onClick={toggleConfirmPasswordVisibility}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-[#214842] focus:outline-none transition-colors duration-200"
                aria-label={
                  showConfirmPassword ? "Hide password" : "Show password"
                }
              >
                {showConfirmPassword ? (
                  <EyeOff className="h-5 w-5 text-[#214842]" />
                ) : (
                  <Eye className="h-5 w-5 text-[#214842]" />
                )}
              </button>
            </div>
              {formik.errors.confirmPassword &&
                formik.touched.confirmPassword && (
                  <small className="text-red-500">
                    {formik.errors.confirmPassword}
                  </small>
                )}
          </div>

          <div className="flex flex-row items-end justify-between w-full">
            <div className="text-sm">
              <span className="text-gray-600">Already have an account? </span>
              <button
                type="button"
                onClick={() => navigate("/user/login")}
                className="font-medium text-primary hover:underline"
              >
                Log in
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex justify-center items-center gap-2 py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-primary bg-secondary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors duration-200"
          >
            <UserPlus className="h-4 w-4" />
            Sign up
          </button>
        </form>
      </div>
    </div>
  );
};

export default UserSignup

