import { useFormik } from "formik";
import { LogIn, Mail, User } from "lucide-react";
import React, { useState } from "react";
import { useSelector } from "react-redux";
import * as Yup from "yup";
import axiosInstance from "../../../axios/axios";
import { toast } from "react-toastify";

const ForgotPassword = () => {
  const { isLoading } = useSelector((state) => state.auth);
  const [loading, setLoading] = useState(false);

  const loginSchema = Yup.object().shape({
    email: Yup.string()
      .trim()
      .required("Email is required")
      .email("Email is invalid")
      .matches(/^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,10}$/, "Email is invalid"),
  });

  const formik = useFormik({
    initialValues: {
      email: "",
    },
    validationSchema: loginSchema,
    onSubmit: async (values, { resetForm }) => {
      try {
        setLoading(true);
        await axiosInstance("/auth/forgot-password", {
          method: "POST",
          data: {
            email: values.email,
          },
        });
        toast.success("Password reset link sent. Please check your email");
        resetForm();
      } catch (error) {
        toast.error(error?.response?.data?.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <div className='min-h-screen bg-[#FAFAF5] flex items-center justify-center p-4'>
      <div className='bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden'>
        {/* Header */}
        <div className='bg-primary p-5 text-center'>
          <div className='inline-flex items-center justify-center h-12 w-12 rounded-full bg-secondary mb-2'>
            <User className='h-8 w-8 text-primary' />
          </div>
          <p className='text-sm text-secondary mt-1'>Enter your email</p>
        </div>

        {/* Form */}
        <form onSubmit={formik.handleSubmit} className='p-6 space-y-5 overflow-y-auto max-h-[80vh]'>
          <div className='space-y-1'>
            <label htmlFor='email' className='text-xs font-medium text-gray-700 flex items-center gap-2'>
              <Mail className='h-4 w-4' />
              Email
            </label>
            <div className='relative'>
              <input
                id='email'
                type='email'
                placeholder='e.g. john@mail.com'
                className='w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-200 outline-none'
                name='email'
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.errors.email && formik.touched.email && <small className='text-red-500'>{formik.errors.email}</small>}
            </div>
          </div>

          <div className='flex justify-between text-xs'>
            <a href='/user/login' className='text-primary hover:underline'>
              Login
            </a>
          </div>

          <button
            type='submit'
            disabled={isLoading || loading}
            className='w-full flex justify-center items-center gap-2 py-2 px-3 border border-transparent rounded-lg shadow-sm text-sm font-medium text-primary bg-secondary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors duration-200'
          >
            {isLoading ? "Submitting..." : "Send Reset Link"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ForgotPassword;
