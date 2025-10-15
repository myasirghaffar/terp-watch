"use client"

import { Edit, Eye, Trash2, Star } from "lucide-react"
import { useSelector } from "react-redux"
import { demoproduct } from "../../../assets/images/images"

const AdminProductCard = ({ product, onEdit, onDelete, onView, isDeleting }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    }).format(date)
  }

  const formatDescription = (htmlDescription) => {
    const tempDiv = document.createElement("div")
    tempDiv.innerHTML = htmlDescription || ""
    const textContent = tempDiv.textContent || tempDiv.innerText || ""
    return textContent.length > 60 ? textContent.substring(0, 60) + "..." : textContent
  }

  const renderStars = (rating) => {
    return (
      <div className="flex">
        {[...Array(5)].map((_, index) => (
          <Star
            key={index}
            size={14}
            className={index < rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}
          />
        ))}
      </div>
    )
  }
  console.log("Product images:", product.images);

  const imageUrl = product?.images?.length > 0
    ? `https://twb.workbrink.com${product.images[0]}`
    : "/placeholder.svg";

  const { categories } = useSelector(state => state.categories)

  const category = categories.find(category => category._id === product.category)

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow">
      <div className="h-48 overflow-hidden">
        <img
          src={imageUrl}
          alt={product.title || product.name || "Unnamed Product"}
          onError={(e) => {
            e.target.onerror = null
            e.target.src = demoproduct
          }}
          className="w-full h-full object-cover transition-transform hover:scale-105"
        />
      </div>

      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <span className="px-2 py-1 text-xs rounded-full bg-[#214842]/10 text-[#214842] font-medium">
            {category?.title || "Uncategorized"}
          </span>
          <div className="flex">{renderStars(product.rating)}</div>
        </div>

        <h3 className="text-lg font-bold mb-2 text-gray-800 line-clamp-2">
          {product.title || product.name || "Unnamed Product"}
        </h3>

        <div className="flex items-center mb-2">
          <span className="text-primary font-bold text-lg">${product.price}</span>
          {product.oldPrice && <span className="text-gray-400 line-through ml-2">${product.oldPrice}</span>}
        </div>

        <p className="text-gray-600 text-sm mb-4 overflow-hidden whitespace-nowrap text-ellipsis">
          {formatDescription(product.description)}
        </p>

        <div className="flex items-center justify-between">
          <div className="text-xs text-gray-500">
            <p>By Admin</p>
            <p>Updated {formatDate(product.updatedAt)}</p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => onView(product._id)}
              className="p-1.5 rounded-full bg-gray-100 hover:bg-[#214842] hover:text-white transition-colors"
              aria-label="View product"
            >
              <Eye size={16} />
            </button>
            <button
              onClick={() => onEdit(product._id)}
              className="p-1.5 rounded-full bg-gray-100 hover:bg-[#EFC368] hover:text-[#214842] transition-colors"
              aria-label="Edit product"
            >
              <Edit size={16} />
            </button>
            <button
              onClick={() => onDelete(product._id)}
              disabled={isDeleting}
              className={`p-1.5 rounded-full ${isDeleting
                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                : "bg-gray-100 hover:bg-red-500 hover:text-white cursor-pointer"
                } transition-colors`}
              aria-label="Delete product"
            >
              {isDeleting ? (
                <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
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

export default AdminProductCard
