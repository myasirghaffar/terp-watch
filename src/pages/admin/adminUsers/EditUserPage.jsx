"use client";

import { useRef, useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { ArrowLeft } from "lucide-react";
import axiosInstance from "../../../axios/axios";
import { toast } from "react-toastify";
import { format } from "date-fns";
import { profile } from "../../../assets/images/images";

const BASE_URL = "https://twb.workbrink.com";

// Validation schema
const UserSchema = Yup.object().shape({
  username: Yup.string().min(2, "Name is too short").max(50, "Name is too long").required("Name is required"),
  email: Yup.string().trim().email("Invalid email format").required("Email is required").matches(/^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,10}$/, "Email is invalid"),
  role: Yup.string().required("Role is required"),
});

export default function EditUserPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [initialValues, setInitialValues] = useState({
    username: "",
    email: "",
    role: "",
    createdAt: "",
    profilePicture: "",
  });
  const [avatarPreview, setAvatarPreview] = useState("");
  const fileInputRef = useRef(null);

  useEffect(() => {
    const getUser = async () => {
      try {
        setLoading(true);
        const data = await axiosInstance.get(`/users/admin/user/${id}`);

        setInitialValues(data.data?.user ? { ...data.data.user, createdAt: format(data.data.user.createdAt, "MMM dd, yyyy") } : {});
        setAvatarPreview(data.data?.user?.profilePicture ? `${BASE_URL}${data.data.user.profilePicture}` : "");
      } catch (error) {
        toast.error("Failed to fetch user data");
      } finally {
        setLoading(false);
      }
    };
    getUser();
  }, [id, navigate]);

  const handleAvatarChange = (e, setFieldValue) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result);
        setFieldValue("profilePicture", file);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (values, { setSubmitting }) => {
    const formData = new FormData();
    formData.append("email", values?.email);
    formData.append("role", values?.role);
    formData.append("username", values?.username);
    formData.append("profilePicture", values.profilePicture);

    try {
      const data = await axiosInstance.put(`/users/admin/useredit/${id}`, formData);

      if (data.status === 200) {
        toast.success("User edited");
        navigate("/adminusers");
      } else {
        toast.error("Failed to edit user");
      }
    } catch (error) {
      toast.error(error.response?.data?.message||"Failed to edit user");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className='flex justify-center items-center h-64'>
        <div className='animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-secondary'></div>
      </div>
    );
  }

  return (
    <div className='container max-w-2xl py-10'>
      <div className='mb-8'>
        <Link to='/adminusers' className='flex items-center gap-2 mb-4 text-gray-600 hover:text-gray-900'>
          <ArrowLeft size={16} />
          Back to Users
        </Link>
        <h1 className='text-2xl font-bold'>Edit User</h1>
        <p className='text-gray-500'>Update user information</p>
      </div>

      <div className='bg-white p-6 rounded-lg border border-gray-200'>
        <Formik initialValues={initialValues} validationSchema={UserSchema} onSubmit={handleSubmit} enableReinitialize={true}>
          {({ isSubmitting, setFieldValue, errors, touched }) => (
            <Form className='space-y-6'>
              {/* Avatar Upload */}
              <div className='space-y-2'>
                <label className='block text-sm font-medium text-gray-700'>Avatar</label>
                <div className='flex items-center space-x-4'>
                  <div className='relative w-20 h-20 overflow-hidden rounded-full border border-gray-300'>
                    <img src={avatarPreview || profile} alt='Avatar preview' className='w-full h-full object-cover' 
                      onError={(e) => {
                        e.target.onerror = null
                        e.target.src = profile
                      }}
                    />
                  </div>
                  <div className='flex flex-col'>
                    <button
                      type='button'
                      onClick={() => fileInputRef.current.click()}
                      className='px-3 py-1.5 text-sm border border-gray-300 rounded-md shadow-sm text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500'
                    >
                      Change Avatar
                    </button>
                    <input
                      ref={fileInputRef}
                      type='file'
                      accept='image/*'
                      onChange={(e) => handleAvatarChange(e, setFieldValue)}
                      className='hidden'
                    />
                    <p className='text-xs text-gray-500 mt-1'>JPG, PNG or GIF (Max. 2MB)</p>
                  </div>
                </div>
              </div>

              <div className='space-y-2'>
                <label htmlFor='name' className='block text-sm font-medium text-gray-700'>
                  Name
                </label>
                <Field
                  id='name'
                  name='username'
                  type='text'
                  className={`w-full px-3 py-2 border ${
                    errors.username && touched.username ? "border-red-500" : "border-gray-300"
                  } rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                />
                <ErrorMessage name='username' component='div' className='text-red-500 text-xs mt-1' />
              </div>

              <div className='space-y-2'>
                <label htmlFor='email' className='block text-sm font-medium text-gray-700'>
                  Email
                </label>
                <Field
                  id='email'
                  name='email'
                  type='email'
                  className={`w-full px-3 py-2 border ${
                    errors.email && touched.email ? "border-red-500" : "border-gray-300"
                  } rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                />
                <ErrorMessage name='email' component='div' className='text-red-500 text-xs mt-1' />
              </div>

              <div className='space-y-2'>
                <label htmlFor='role' className='block text-sm font-medium text-gray-700'>
                  Role
                </label>
                <Field
                  as='select'
                  id='role'
                  name='role'
                  className={`w-full px-3 py-2 border ${
                    errors.role && touched.role ? "border-red-500" : "border-gray-300"
                  } rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                >
                  <option value='user'>User</option>
                  <option value='super-admin'>Super Admin</option>
                  <option value='admin'>Admin</option>
                </Field>
                <ErrorMessage name='role' component='div' className='text-red-500 text-xs mt-1' />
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

              <div className='space-y-2'>
                <label htmlFor='joined' className='block text-sm font-medium text-gray-700'>
                  Joined Date
                </label>
                <Field
                  id='joined'
                  name='createdAt'
                  type='text'
                  disabled
                  className='w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm bg-gray-50'
                />
                <p className='text-xs text-gray-500'>Join date cannot be modified</p>
              </div>

              <div className='flex justify-end gap-2 pt-4'>
                <Link
                  to='/adminusers'
                  className='px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500'
                >
                  Cancel
                </Link>
                <button
                  type='submit'
                  disabled={isSubmitting}
                  className='px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-secondary hover:bg-secondary-light focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-secondary disabled:bg-secondary-light'
                >
                  {isSubmitting ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}
