"use client"

import { useRef, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Formik, Form, Field, ErrorMessage } from "formik"
import * as Yup from "yup"
import { ArrowLeft, Eye, EyeOff } from "lucide-react"
import axiosInstance from "../../../axios/axios"
import { toast } from "react-toastify"

// Validation schema
const UserSchema = Yup.object().shape({
  username: Yup.string().min(2, "Name is too short").max(50, "Name is too long").required("Name is required"),
  email: Yup.string().trim().email("Invalid email format").required("Email is required").matches(/^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,10}$/, "Email is invalid"),
  role: Yup.string().required("Role is required"),
  password: Yup.string().required("Password is required").min(8, "Password must be at least 8 characters"),
})

export default function AddUserPage() {
  const navigate = useNavigate()
  const [avatarPreview, setAvatarPreview] = useState(null)
  const [showPassword, setShowPassword] = useState(false);
  const fileInputRef = useRef(null)

  const initialValues = {
    email: "",
    role: "user",
    username: '',
    profilePicture: null,
    password: ''
  }

  const handleAvatarChange = (e, setFieldValue) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setAvatarPreview(reader.result)
        setFieldValue("profilePicture", file)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = async(values, { setSubmitting }) => {

    const formData = new FormData();
    formData.append("email", values?.email);
    formData.append("role", values?.role);
    formData.append("username", values?.username);
    formData.append("password", values?.password);
    formData.append("profilePicture", values.profilePicture);
    
    try {
      const data = await axiosInstance.post("/users/admin/create-user", formData)
      toast.success('User created successfully')
      navigate("/adminusers")
    } catch (error) {
      toast.error(error.response?.data?.message || 'Something went wrong while creating user')
    }finally{
      setSubmitting(false)
    }
  }

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="container max-w-2xl py-10">
      <div className="mb-8">
        <Link to="/adminusers" className="flex items-center gap-2 mb-4 text-gray-600 hover:text-gray-900">
          <ArrowLeft size={16} />
          Back to Users
        </Link>
        <h1 className="text-2xl font-bold">Add New User</h1>
        <p className="text-gray-500">Create a new user account</p>
      </div>

      <div className="bg-white p-6 rounded-lg border border-gray-200">
        <Formik initialValues={initialValues} validationSchema={UserSchema} onSubmit={handleSubmit}>
          {({ isSubmitting, setFieldValue, errors, touched }) => (
            <Form className="space-y-6">
              {/* Avatar Upload */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Avatar</label>
                <div className="flex items-center space-x-4">
                  <div className="relative w-20 h-20 overflow-hidden rounded-full border border-gray-300 bg-gray-100">
                    {avatarPreview ? (
                      <img
                        src={avatarPreview || "/placeholder.svg"}
                        alt="Avatar preview"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full text-gray-400">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-10 w-10"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                          />
                        </svg>
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current.click()}
                      className="px-3 py-1.5 text-sm border border-gray-300 rounded-md shadow-sm text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                    >
                      Upload Avatar
                    </button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleAvatarChange(e, setFieldValue)}
                      className="hidden"
                    />
                    <p className="text-xs text-gray-500 mt-1">JPG, PNG or GIF (Max. 2MB)</p>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="username" className="block text-sm font-medium text-gray-700">
                  Name
                </label>
                <Field
                  id="username"
                  name="username"
                  type="text"
                  placeholder="Enter user's full name"
                  className={`w-full px-3 py-2 border ${
                    errors.username && touched.username ? "border-red-500" : "border-gray-300"
                  } rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                />
                <ErrorMessage name="username" component="div" className="text-red-500 text-xs mt-1" />
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                  Email
                </label>
                <Field
                  id="email"
                  name="email"
                  type="email"
                  placeholder="user@example.com"
                  className={`w-full px-3 py-2 border ${
                    errors.email && touched.email ? "border-red-500" : "border-gray-300"
                  } rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                />
                <ErrorMessage name="email" component="div" className="text-red-500 text-xs mt-1" />
              </div>

              <div className="space-y-2">
                <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                  Password
                </label>
                <div className='relative'>
                <Field
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="user@example.com"
                  className={`w-full px-3 py-2 border ${
                    errors.password && touched.password ? "border-red-500" : "border-gray-300"
                  } rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                />
                <button
                  type='button'
                  onClick={togglePasswordVisibility}
                  className='absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-[#214842] focus:outline-none transition-colors duration-200'
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                {showPassword ? <EyeOff className='h-4 w-4 text-[#214842]' /> : <Eye className='h-4 w-4 text-[#214842]' />}
              </button>
              </div>
                <ErrorMessage name="password" component="div" className="text-red-500 text-xs mt-1" />
              </div>

              <div className="space-y-2">
                <label htmlFor="role" className="block text-sm font-medium text-gray-700">
                  Role
                </label>
                <Field
                  as="select"
                  id="role"
                  name="role"
                  className={`w-full px-3 py-2 border ${
                    errors.role && touched.role ? "border-red-500" : "border-gray-300"
                  } rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                >
                  <option value="user">User</option>
                  <option value="super-admin">Super Admin</option>
                  <option value="admin">Admin</option>
                </Field>
                <ErrorMessage name="role" component="div" className="text-red-500 text-xs mt-1" />
                <p className="text-xs text-gray-500 mt-1">The role determines what permissions the user will have</p>
              </div>

              {/* <div className="space-y-2">
                <label htmlFor="status" className="block text-sm font-medium text-gray-700">
                  Status
                </label>
                <Field
                  as="select"
                  id="status"
                  name="status"
                  className={`w-full px-3 py-2 border ${
                    errors.status && touched.status ? "border-red-500" : "border-gray-300"
                  } rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                  <option value="Suspended">Suspended</option>
                </Field>
                <ErrorMessage name="status" component="div" className="text-red-500 text-xs mt-1" />
              </div> */}

              <div className="pt-4">
                <div className="flex justify-end gap-4">
                  <Link
                    to="/adminusers"
                    className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                  >
                    Cancel
                  </Link>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-secondary hover:bg-secondary-light focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-secondary disabled:bg-secondary-light"
                  >
                    {isSubmitting ? "Creating..." : "Create User"}
                  </button>
                </div>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  )
}

