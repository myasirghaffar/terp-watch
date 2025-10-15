"use client"

import { PlusCircle } from "lucide-react"
import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { useSelector } from "react-redux"
import AdminBlogCard from "./AdminBlogCard"
import { toast } from "react-toastify"
import axiosInstance from "../../../axios/axios"

const AdminBlogs = () => {
  const navigate = useNavigate()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [allBlog, setAllBlog] = useState(null)
  const [deletingBlogId, setDeletingBlogId] = useState(null)
  const user = useSelector((state) => state.auth)

  const handleEditBlog = (id) => {
    // Implement edit functionality or keep as placeholder
    navigate(`/dashboard/edit/blog/${id}`)
  }

  const handleViewBlog = (id) => {
    navigate(`/dashboard/blog/${id}`)
  }

  const handleDeleteConfirmation = async (id) => {
    // Show confirmation dialog
    if (!window.confirm("Are you sure you want to delete this blog?")) {
      return
    }

    try {
      setDeletingBlogId(id)

     await axiosInstance.delete(`https://twb.workbrink.com/api/blogs/${id}`)
      toast.success("Blog deleted successfully")

      // Update the UI by removing the deleted blog
      setAllBlog(allBlog.filter((blog) => blog._id !== id))
    } catch (error) {
      console.error("Error deleting blog:", error)
      toast.error(error.message || "Failed to delete blog")
    } finally {
      setDeletingBlogId(null)
    }
  }

  const handleFetch = async () => {
    try {
      setIsSubmitting(true)

      const response = await axiosInstance.get("https://twb.workbrink.com/api/blogs")

      const data = response.data
      setAllBlog(data?.blogs)
    } catch (error) {
      toast.error(error.message || "Failed to fetch blogs")
    } finally {
      setIsSubmitting(false)
    }
  }

  useEffect(() => {
    handleFetch()
  }, [])

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">Blogs</h1>
        <button
          onClick={() => navigate("/dashboard/create/blog")}
          className="flex items-center gap-2 px-4 py-2 bg-secondary hover:bg-secondary-light text-gray-800 rounded-lg hover:bg-opacity-90 transition-colors"
        >
          <PlusCircle size={18} />
          <span>Create Blog</span>
        </button>
      </div>

      {isSubmitting ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-secondary"></div>
        </div>
      ) : allBlog != null && allBlog?.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <p className="text-gray-500 mb-4">No blogs found matching your criteria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allBlog?.map((blog) => (
            <AdminBlogCard
              key={blog?._id}
              blog={blog}
              onEdit={handleEditBlog}
              onDelete={handleDeleteConfirmation}
              onView={handleViewBlog}
              isDeleting={deletingBlogId === blog?._id}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default AdminBlogs

