"use client"

import { Edit, Eye, Trash2 } from "lucide-react"
import { useState, useEffect } from "react"

const AdminBlogCard = ({ blog, onEdit, onDelete, onView, isDeleting }) => {
  // State to store the stripped description
  const [strippedDescription, setStrippedDescription] = useState("")

  // Function to strip HTML tags and truncate text
  useEffect(() => {
    if (blog.description) {
      // Create a temporary div to parse HTML
      const tempDiv = document.createElement("div")
      tempDiv.innerHTML = blog.description

      // Get text content without HTML tags
      const textContent = tempDiv.textContent || tempDiv.innerText || ""

      // Truncate to approximately one line (around 60 characters)
      const truncated = textContent.length > 60 ? textContent.substring(0, 60) + "..." : textContent

      setStrippedDescription(truncated)
    }
  }, [blog.description])

  // Format date to a more readable format
  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    }).format(date)
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow">
      <div className="h-48 overflow-hidden">
        <img
          src={`https://twb.workbrink.com/${blog.image}`}
          alt={blog.title}
          className="w-full h-full object-cover transition-transform hover:scale-105"
        />
      </div>

      <div className="p-5">
        <div className="flex flex-wrap gap-2 mb-3">
          {/* {blog.tags.map((tag, index) => (
            <span
              key={index}
              className="px-2 py-1 text-xs rounded-full bg-[#214842]/10 text-[#214842] font-medium"
            >
              {tag}
            </span>
          ))} */}
        </div>

        <h3 className="text-lg font-bold mb-2 text-gray-800 line-clamp-2">{blog.title}</h3>
        <p className="text-gray-600 text-sm mb-4 overflow-hidden whitespace-nowrap text-ellipsis">
          {strippedDescription}
        </p>

        <div className="flex items-center justify-between">
          <div className="text-xs text-gray-500">
            <p>By {blog.createdBy?.role}</p>
            <p>Updated {formatDate(blog.updatedAt)}</p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => onView(blog._id)}
              className="p-1.5 rounded-full bg-gray-100 hover:bg-[#214842] hover:text-white transition-colors"
              aria-label="View blog"
            >
              <Eye size={16} />
            </button>
            <button
              onClick={() => onEdit(blog._id)}
              className="p-1.5 rounded-full bg-gray-100 hover:bg-[#EFC368] hover:text-[#214842] transition-colors"
              aria-label="Edit blog"
            >
              <Edit size={16} />
            </button>
            <button
              onClick={() => {
                console.log("Deleting blog:", blog._id)
                onDelete(blog._id)
              }}
              disabled={isDeleting}
              className={`p-1.5 rounded-full ${
                isDeleting
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : "bg-gray-100 hover:bg-red-500 hover:text-white cursor-pointer"
              } transition-colors`}
              aria-label="Delete blog"
            >
              {isDeleting ? (
                <svg
                  className="animate-spin h-4 w-4"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
              ) : (
                <Trash2 size={16} />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminBlogCard

