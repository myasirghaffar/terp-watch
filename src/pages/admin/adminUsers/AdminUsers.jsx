"use client";

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { MoreHorizontal, UserPlus, Mail, Calendar, Pencil, Trash } from "lucide-react";
import axiosInstance from "../../../axios/axios";
import { toast } from "react-toastify";
import { format } from "date-fns";
import { profile } from "../../../assets/images/images";

const BASE_URL = "https://twb.workbrink.com";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [dropdownOpenId, setDropdownOpenId] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const data = await axiosInstance.get("/users/getall");

        setUsers(data.data?.users || []);
      } catch (error) {
        toast.error("Error fetching users:", error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  // Function to get role badge color
  const getRoleBadgeColor = (role) => {
    switch (role) {
      case "super-admin":
        return "bg-purple-100 text-purple-800";
      case "admin":
        return "bg-green-100 text-green-800";
      case "user":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const handleDeleteUser = async (userId) => {
    setDropdownOpenId(null);
    if (window.confirm("Are you sure you want to delete this user?")) {
      const response = await axiosInstance.delete(`/users/${userId}`);
      if (response.status === 200) {
        toast.success("User deleted successfully");
      } else toast.error("Failed to delete user");
      setUsers(users.filter((user) => user._id !== userId));
    }
  };

  const toggleDropdown = (userId) => {
    setDropdownOpenId(dropdownOpenId === userId ? null : userId);
  };

  // Close dropdown when clicking outside
  const handleClickOutside = () => {
    if (dropdownOpenId !== null) {
      setDropdownOpenId(null);
    }
  };

  return (
    <div className='space-y-6' onClick={handleClickOutside}>
      {/* Header */}
      <div className='flex justify-between items-center'>
        <h1 className='text-2xl font-bold'>Users</h1>
        {/* Add User Button */}
        <Link
          to='/adminusers/add'
          className='flex items-center justify-center gap-2 bg-secondary hover:bg-secondary-light text-gray-800 px-4 py-2 rounded-lg transition-colors'
        >
          <UserPlus size={18} />
          Add User
        </Link>
      </div>

      {loading ? (
        <div className='flex justify-center items-center h-64'>
          <div className='animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-secondary'></div>
        </div>
      ) : (
        <>
          <div className='hidden md:block bg-white rounded-lg border border-gray-200 overflow-hidden'>
            <table className='w-full'>
              <thead>
                <tr className='border-b border-gray-200'>
                  <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>User</th>
                  <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>Email</th>
                  <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>Role</th>
                  <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>Joined</th>
                  <th className='px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider'>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user, idx) => (
                  <tr key={user.id} className='hover:bg-gray-50'>
                    <td className='px-6 py-4 whitespace-nowrap'>
                      <div className='flex items-center'>
                        <div className='flex-shrink-0 h-10 w-10'>
                          <img
                            className='h-10 w-10 rounded-full object-cover'
                            src={user.profilePicture ? `${BASE_URL}${user.profilePicture}` : profile}
                            alt={user.name}
                            onError={(e) => {
                              e.target.onerror = null
                              e.target.src = profile
                            }}
                          />
                        </div>
                        <div className='ml-2'>
                          <div className='text-sm font-medium text-gray-900'>
                            {user.username.length > 30 ? `${user.username.slice(0, 30)}...` : user.username}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className='px-6 py-4 whitespace-nowrap'>
                      <div className='flex items-center text-sm text-gray-500'>
                        <Mail className='w-4 h-4 mr-2 text-gray-400' />
                        {user.email.length > 30 ? `${user.email.slice(0, 30)}...` : user.email}
                      </div>
                    </td>
                    <td className='px-6 py-4 whitespace-nowrap'>
                      <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getRoleBadgeColor(user.role)}`}>
                        {user.role}
                      </span>
                    </td>
                    <td className='px-6 py-4 whitespace-nowrap'>
                      <div className='flex items-center text-sm text-gray-500'>
                        <Calendar className='w-4 h-4 mr-2 text-gray-400' />
                        {format(user.createdAt, "MMM dd, yyyy")}
                      </div>
                    </td>

                    <td className='px-6 py-4 whitespace-nowrap text-right text-sm font-medium relative'>
                      <button
                        className='text-gray-400 hover:text-gray-600'
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleDropdown(user._id);
                        }}
                      >
                        <MoreHorizontal className='w-5 h-5' />
                      </button>
                      {dropdownOpenId === user._id && (
                        <div className={`absolute right-0 bottom-0 mt-2 w-48 bg-white rounded-md shadow-lg z-10 border border-gray-200`}>
                          <div className='py-1'>
                            <Link
                              to={`/adminusers/edit/${user._id}`}
                              className='flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100'
                              onClick={(e) => e.stopPropagation()}
                            >
                              <Pencil className='mr-2 h-4 w-4' />
                              <span>Edit</span>
                            </Link>
                            <button
                              className='flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-gray-100'
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDeleteUser(user._id);
                              }}
                            >
                              <Trash className='mr-2 h-4 w-4' />
                              <span>Delete</span>
                            </button>
                          </div>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className='md:hidden space-y-4'>
            {users.map((user) => (
              <div key={user._id} className='bg-white rounded-lg border border-gray-200 p-4'>
                <div className='flex justify-between items-start'>
                  <div className='flex items-center'>
                    <img
                      className='h-10 w-10 rounded-full object-cover'
                      src={user.profilePicture ? `${BASE_URL}${user.profilePicture}` : profile}
                      alt={user.name}
                    />
                    <div className='ml-3'>
                      <div className='text-sm font-medium text-gray-900'>
                        {user.username.length > 15 ? `${user.username.slice(0, 15)}...` : user.username}
                      </div>
                      <div className='flex items-center text-xs text-gray-500 mt-1'>
                        <Mail className='w-3 h-3 mr-1 text-gray-400' />
                        {user.email.length > 20 ? `${user.email.slice(0, 20)}...` : user.email}
                      </div>
                    </div>
                  </div>
                  <div className='relative'>
                    <button
                      className='text-gray-400 hover:text-gray-600'
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleDropdown(user._id);
                      }}
                    >
                      <MoreHorizontal className='w-5 h-5' />
                    </button>
                    {dropdownOpenId === user._id && (
                      <div className='absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-10 border border-gray-200'>
                        <div className='py-1'>
                          <Link
                            to={`/adminusers/edit/${user._id}`}
                            className='flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100'
                            onClick={(e) => e.stopPropagation()}
                          >
                            <Pencil className='mr-2 h-4 w-4' />
                            <span>Edit</span>
                          </Link>
                          <button
                            className='flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-gray-100'
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteUser(user._id);
                            }}
                          >
                            <Trash className='mr-2 h-4 w-4' />
                            <span>Delete</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className='mt-4 flex flex-wrap gap-2'>
                  <div className='flex items-center text-xs text-gray-500'>
                    <span className={`px-2 py-1 rounded-full ${getRoleBadgeColor(user.role)}`}>{user.role}</span>
                  </div>
                  <div className='flex items-center text-xs text-gray-500'>
                    <Calendar className='w-3 h-3 mr-1 text-gray-400' />
                    {format(user.createdAt, "MMM dd, yyyy")}
                  </div>
                  <div className='flex items-center'>
                    <span className='px-2 py-1 text-xs font-semibold rounded-full bg-green-50 text-green-700'>{user.status}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
