"use client"

import { ArrowLeft, Calendar, User } from "lucide-react"
import { useState, useEffect } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { useSelector } from "react-redux"
import { toast } from "react-toastify"
import axiosInstance from "../../../axios/axios"

const AdminBlogDetail = () => {
  const navigate = useNavigate()
  const { id } = useParams()
  const [blog, setBlog] = useState(null)
  const [loading, setLoading] = useState(true)
  const user = useSelector((state) => state.auth)

  useEffect(() => {
    const fetchBlogDetails = async () => {
      try {
        setLoading(true)

        const response = await axiosInstance(`https://twb.workbrink.com/api/blogs/${id}`)

        const data = response.data
        setBlog(data.blog)
      } catch (error) {
        console.error("Error fetching blog details:", error)
        toast.error(error.message || "Failed to fetch blog details")
      } finally {
        setLoading(false)
      }
    }

    if (id) {
      fetchBlogDetails()
    }
  }, [id, user])

  // Format date to a more readable format
  const formatDate = (dateString) => {
    if (!dateString) return "N/A"

    const date = new Date(dateString)
    return new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(date)
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-secondary"></div>
      </div>
    )
  }

  if (!blog) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 max-w-4xl mx-auto">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-[#214842] hover:underline mb-6">
          <ArrowLeft size={18} />
          <span>Back to blogs</span>
        </button>
        <div className="text-center py-12">
          <p className="text-gray-500 mb-4">Blog not found or has been removed.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 max-w-4xl mx-auto">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-[#214842] hover:underline mb-6">
        <ArrowLeft size={18} />
        <span>Back to blogs</span>
      </button>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">{blog.title}</h1>

        <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-6">
          <div className="flex items-center gap-1">
            <User size={16} />
            <span>{blog.createdBy?.role || "Admin"}</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar size={16} />
            <span>Published: {formatDate(blog.createdAt)}</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar size={16} />
            <span>Updated: {formatDate(blog.updatedAt)}</span>
          </div>
          {blog.type && <div className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-xs">{blog.type}</div>}
        </div>
      </div>

      <div className="mb-8">
        {blog.image && (
          <img
            src={`https://twb.workbrink.com/${blog.image}`}
            alt={blog.title}
            className="w-full h-80 object-cover rounded-lg mb-6"
          />
        )}

        {/* <div className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Description</h2>
          <p className="text-gray-700">{blog.description}</p>
        </div> */}

        <div className="prose max-w-none">
          <h2 className="text-xl font-semibold mb-2">Content</h2>
          {/* Render HTML content safely */}
          <div className="text-gray-700 blog-content" dangerouslySetInnerHTML={{ __html: blog.description }} />
        </div>
      </div>
    </div>
  )
}

export default AdminBlogDetail

