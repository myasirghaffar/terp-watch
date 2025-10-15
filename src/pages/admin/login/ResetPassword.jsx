"use client";

import { useFormik } from "formik";
import { Eye, EyeOff, Lock, UserPlus, Mail, User } from "lucide-react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import * as Yup from "yup";
import { registerUser } from "../../../store/userAuthSlice";
import axiosInstance from "../../../axios/axios";
import { toast } from "react-toastify";
// import { registerUser } from "../../../store/authSlice"

const ResetPassword = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { isLoading } = useSelector((state) => state.auth);
  const { token } = useParams();

  const signupSchema = Yup.object().shape({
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
      password: "",
      confirmPassword: "",
    },
    validationSchema: signupSchema,
    onSubmit: async (values, { resetForm }) => {
      try {
        setLoading(true);
        await axiosInstance(`/auth/reset-password/${token}`, {
          method: "POST",
          data: {
            password: values.password,
          },
        });
        toast.success("Password Updated Successfully. Please login to continue.");
        resetForm();
      } catch (error) {
        toast.error(error?.response?.data?.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    },
  });

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };

  return (
    <div className='min-h-screen bg-[#FAFAF5] flex items-center justify-center p-4'>
      <div className='bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden'>
        <div className='bg-primary p-6 text-center'>
          <div className='inline-flex items-center justify-center h-16 w-16 rounded-full bg-secondary mb-2'>
            <User className='h-8 w-8 text-primary' />
          </div>
          <h2 className='text-2xl font-bold text-white'>Reset Password</h2>
        </div>

        <form onSubmit={formik.handleSubmit} className='p-8 space-y-6'>
          <div className='space-y-2'>
            <label htmlFor='password' className='text-sm font-medium text-gray-700 flex items-center gap-2'>
              <Lock className='h-4 w-4' />
              Password
            </label>
            <div className='relative'>
              <input
                type={showPassword ? "text" : "password"}
                className='w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-200 outline-none'
                placeholder='••••••••'
                name='password'
                value={formik.values.password}
                onChange={formik.handleChange}
              />
              <button
                type='button'
                onClick={togglePasswordVisibility}
                className='absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-[#214842] focus:outline-none transition-colors duration-200'
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff className='h-5 w-5 text-[#214842]' /> : <Eye className='h-5 w-5 text-[#214842]' />}
              </button>
            </div>
              {formik.errors.password && formik.touched.password && <small className='text-red-500'>{formik.errors.password}</small>}
          </div>

          <div className='space-y-2'>
            <label htmlFor='confirmPassword' className='text-sm font-medium text-gray-700 flex items-center gap-2'>
              <Lock className='h-4 w-4' />
              Confirm Password
            </label>
            <div className='relative'>
              <input
                type={showConfirmPassword ? "text" : "password"}
                className='w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-200 outline-none'
                placeholder='••••••••'
                name='confirmPassword'
                value={formik.values.confirmPassword}
                onChange={formik.handleChange}
              />
              <button
                type='button'
                onClick={toggleConfirmPasswordVisibility}
                className='absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-[#214842] focus:outline-none transition-colors duration-200'
                aria-label={showConfirmPassword ? "Hide password" : "Show password"}
              >
                {showConfirmPassword ? <EyeOff className='h-5 w-5 text-[#214842]' /> : <Eye className='h-5 w-5 text-[#214842]' />}
              </button>
            </div>
              {formik.errors.confirmPassword && formik.touched.confirmPassword && (
                <small className='text-red-500'>{formik.errors.confirmPassword}</small>
              )}
          </div>

          <button
            type='submit'
            disabled={isLoading}
            className='w-full flex justify-center items-center gap-2 py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-primary bg-secondary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors duration-200'
          >
            <UserPlus className='h-4 w-4' />
            {isLoading ? "Submitting..." : "Reset Password"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ResetPassword;
