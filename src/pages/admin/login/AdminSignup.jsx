import { useFormik } from "formik";
import { Eye, EyeOff, Lock, UserPlus, Mail, User } from "lucide-react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import * as Yup from "yup";
import { registerUser } from "../../../store/authSlice";

const AdminSignup = () => {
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
    confirmPassword: Yup.string()
      .required("Please confirm your password")
      .oneOf([Yup.ref("password")], "Passwords must match"),
  });

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
      confirmPassword: "",
    },
    validationSchema: signupSchema,
    onSubmit: (values) => {
      const { confirmPassword, ...userData } = values;
      dispatch(registerUser({ data: userData, callback: () => navigate("/login") }));
    },
  });

  return (
    <div className="min-h-screen bg-[#FAFAF5] flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-sm overflow-hidden">
        <div className="bg-primary p-5 text-center">
          <div className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-secondary mb-2">
            <User className="h-6 w-6 text-primary" />
          </div>
          <h2 className="text-lg font-bold text-white">Create Account</h2>
          <p className="text-sm text-secondary mt-1">Sign up to get started</p>
        </div>

        <form onSubmit={formik.handleSubmit} className="p-6 space-y-5 overflow-y-auto max-h-[80vh]">
          <div className="space-y-1">
            <label className="text-xs font-medium text-gray-700 flex items-center gap-2">
              <Mail className="h-4 w-4" /> Email
            </label>
            <input
              type="email"
              className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary text-sm"
              name="email"
              value={formik.values.email}
              onChange={formik.handleChange}
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-gray-700 flex items-center gap-2">
              <Lock className="h-4 w-4" /> Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary text-sm"
                name="password"
                value={formik.values.password}
                onChange={formik.handleChange}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-[#214842] focus:outline-none"
              >
                {showPassword ? <EyeOff className="h-4 w-4 text-[#214842]" /> : <Eye className="h-4 w-4 text-[#214842]" />}
              </button>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-gray-700 flex items-center gap-2">
              <Lock className="h-4 w-4" /> Re-enter Password
            </label>
            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary text-sm"
                name="confirmPassword"
                value={formik.values.confirmPassword}
                onChange={formik.handleChange}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-[#214842] focus:outline-none"
              >
                {showConfirmPassword ? <EyeOff className="h-4 w-4 text-[#214842]" /> : <Eye className="h-4 w-4 text-[#214842]" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex justify-center items-center gap-2 py-2 px-3 border border-transparent rounded-lg shadow-sm text-sm font-medium text-primary bg-secondary focus:ring-2 focus:ring-offset-2 focus:ring-primary"
          >
            <UserPlus className="h-4 w-4" /> Sign up
          </button>

          <div className="text-center text-sm mt-3">
            <span className="text-gray-600">Already have an account? </span>
            <button
              type="button"
              onClick={() => navigate("/admin/login")}
              className="font-medium text-primary hover:underline"
            >
              Log in
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminSignup;
