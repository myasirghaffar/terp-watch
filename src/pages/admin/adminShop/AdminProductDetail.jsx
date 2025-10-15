"use client"

import { ArrowLeft, Calendar, User, Star, CloudCog } from "lucide-react"
import { useState, useEffect } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { useSelector } from "react-redux"
import { toast } from "react-toastify"
import ProductImageCarousel from "./ProductImageCarousel"
const BASE_URL = "https://twb.workbrink.com";

const AdminProductDetail = () => {
  const navigate = useNavigate()
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const user = useSelector((state) => state.auth)

  useEffect(() => {
    const fetchProductDetails = async () => {
      try {
        setLoading(true)

        // Get token for authentication
        const token = user?.token || localStorage.getItem("token")

        // Fetch product details from API
        const response = await fetch(`https://twb.workbrink.com/api/products/${id}`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        })

        if (!response.ok) {
          const errorData = await response.json()
          throw new Error(errorData.message || "Failed to fetch product details")
        }

        const data = await response.json()
        console.log('data',data)
        setProduct(data && data) // Assuming API returns { product: { ...productData } }

      } catch (error) {
        console.error("Error fetching product details:", error)
        toast.error(error.message || "Failed to fetch product details")
      } finally {
        setLoading(false)
      }
    }

    if (id) {
      fetchProductDetails()
    }
  }, [id, user])

  console.log('data in product',product)
  // Format date to a readable format
  const formatDate = (dateString) => {
    if (!dateString) return "N/A"
    const date = new Date(dateString)
    return new Intl.DateTimeFormat("en-US", { year: "numeric", month: "long", day: "numeric" }).format(date)
  }

  // Render star ratings
  const renderStars = (rating) => (
    <div className="flex">
      {[...Array(5)].map((_, index) => (
        <Star
          key={index}
          size={16}
          className={index < rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}
        />
      ))}
    </div>
  )

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-secondary"></div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 max-w-4xl mx-auto">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-[#214842] hover:underline mb-6">
          <ArrowLeft size={18} />
          <span>Back to products</span>
        </button>
        <div className="text-center py-12">
          <p className="text-gray-500 mb-4">Product not found or has been removed.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 max-w-4xl mx-auto">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-[#214842] hover:underline mb-6">
        <ArrowLeft size={18} />
        <span>Back to products</span>
      </button>

      <div className="flex flex-col md:flex-row gap-8">
        {/* <div className="md:w-1/2">
          <img
            src={`https://twb.workbrink.com${product.images[0]}`}
            alt={product.title || product.name || "Product"}
            className="w-full h-auto object-cover rounded-lg"
          />
        </div> */}

        <ProductImageCarousel images={product.images} />

        <div className="md:w-1/2">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">{product.title || product.name || "Unnamed Product"}</h1>

          <div className="flex items-center gap-4 mb-4">
            <div className="flex">{renderStars(product.rating)}</div>
            <span className="text-gray-500">{product.rating} out of 5</span>
          </div>

          <div className="flex items-center gap-2 mb-6">
            <span className="text-primary text-2xl font-bold">${product.price}</span>
            {product.oldPrice && <span className="text-gray-400 line-through text-lg">${product.oldPrice}</span>}
          </div>

          <div className="mb-6">
            <span className="px-3 py-1 bg-[#214842]/10 text-[#214842] rounded-full text-sm font-medium">
              {product.category?.title || "Uncategorized"}
            </span>
          </div>

          <div className="mb-6">
            <h2 className="text-lg font-semibold mb-2">Description</h2>
            <p className="text-gray-700">{product.description || "No description available."}</p>
          </div>

          <div className="flex flex-wrap gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-1">
              <User size={16} />
              <span>Added by: {product.createdBy?.role || "Admin"}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar size={16} />
              <span>Created: {formatDate(product.createdAt)}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar size={16} />
              <span>Updated: {formatDate(product.updatedAt)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminProductDetail
