"use client"

import { useState, useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { toast } from "react-toastify"
import { useForm } from "react-hook-form"
import * as Yup from "yup"
import { yupResolver } from "@hookform/resolvers/yup"
import demoProductImage from "../../../assets/images/demo-product.png"
import { fetchCategories } from "../../../store/categoriesSlice"

const BASE_URL = "https://twb.workbrink.com";

const EditProduct = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [product, setProduct] = useState(null)
  const [images, setImages] = useState([])
  const [imageFiles, setImageFiles] = useState([])
  const [existingImages, setExistingImages] = useState([])
  const [imageError, setImageError] = useState('')
  const user = useSelector((state) => state.auth)
  const dispatch = useDispatch()

  const { categories, loading: loadingCategories } = useSelector(state => state.categories)
  
   useEffect(() => {
     if(!categories?.length) dispatch(fetchCategories());
    }, [dispatch]);

  const validationSchema = Yup.object().shape({
    name: Yup.string().trim().required("Product name is required"),
    price: Yup.number().transform((value, originalValue) => (originalValue === "" ? null : value)).required("Price is required").positive("Price must be positive"),
    category: Yup.string().trim().required("Category is required"),
    description: Yup.string().trim().required("Description is required"),
    quantity: Yup.number().transform((value, originalValue) => (originalValue === "" ? null : value)).required("Quantity is required").min(0, "Quantity must be greater or equal to 0"),
  })

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    reset,
  } = useForm({
    mode: "onTouched",
    resolver: yupResolver(validationSchema),
  })

  // Fetch product data
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true)
        const token = user?.token || localStorage.getItem("token")

        // Make the API call to fetch the product data
        const response = await fetch(`https://twb.workbrink.com/api/products/${id}`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        })

        if (!response.ok) {
          // If the API call fails, try to get error details
          let errorMessage = "Failed to fetch product"
          try {
            const errorData = await response.json()
            errorMessage = errorData.message || errorMessage
          } catch (e) {
            // If parsing JSON fails, use the default error message
          }
          throw new Error(errorMessage)
        }

        // Parse the response data
        const data = await response.json()
        console.log("Product data fetched:", data)

        // If the API returns the product in a nested object, adjust accordingly
        const productData = data.product || data
        setProduct(productData)

        // Set form values from the fetched product data
        setValue("name", productData.title)
        setValue("price", productData.price)
        setValue("oldPrice", productData.oldPrice || 0)
        setValue("category", productData.category?._id || "")
        setValue("description", productData.description)
        setValue("quantity", productData.quantity)

        // Set existing images
        if (productData.images?.length) {
          // Handle image path based on your API response structure
          const imagePath = productData.images.map(img =>
            img.startsWith("http")
              ? img
              : `https://twb.workbrink.com${img}`
          )
          setExistingImages(imagePath)
        }
      } catch (error) {
        console.error("Error fetching product:", error)

        // If API call fails, fall back to sample data for development
        if (process.env.NODE_ENV === "development") {
          console.log("Using sample data in development mode")
          const sampleProduct = {
            _id: id,
            name: "Caryophellene",
            price: 12.99,
            oldPrice: 14.99,
            description: "THC 10.0-16.0(2mg)3 CBD 0.0-1.0(mg)4",
            image: demoProductImage,
            category: "THC 10-15% (Sativa)",
            rating: 4,
            createdAt: "2023-06-15T10:30:00Z",
            updatedAt: "2023-06-20T14:45:00Z",
            createdBy: { role: "Admin" },
          }

          setProduct(sampleProduct)
          setValue("name", sampleProduct.name)
          setValue("price", sampleProduct.price)
          setValue("oldPrice", sampleProduct.oldPrice || "")
          setValue("category", sampleProduct.category || "")
          setValue("description", sampleProduct.description)

          if (sampleProduct.images) {
            setExistingImages(sampleProduct.images || [])
          }
        } else {
          // In production, show error and navigate back
          toast.error(error.message || "Failed to fetch product")
          navigate("/adminshop")
        }
      } finally {
        setLoading(false)
      }
    }

    if (id) {
      fetchProduct()
    }
  }, [id, user, navigate, setValue])

  const handleImageChange = (e) => {
    const allowedTypes = ["image/png", "image/jpeg", "image/jpg", "image/webp"]
    const files = Array.from(e.target.files)
    const updatedImages = [...images]
    const updatedImageFiles = [...imageFiles]
    setImageError('')

    files.forEach((file) => {
      if (!allowedTypes.includes(file.type)) {
        toast.error("Only PNG, JPG, JPEG, WEBP images are allowed.")
        return
      }
      const reader = new FileReader()
      reader.onload = () => {
        updatedImages.push(reader.result)
        updatedImageFiles.push(file)
        setImages([...updatedImages])
        setImageFiles([...updatedImageFiles])
      }
      reader.readAsDataURL(file)
    })
  }

  const removeImage = (index) => {
    const updatedImages = images.filter((_, i) => i !== index)
    const updatedImageFiles = imageFiles.filter((_, i) => i !== index)
    setImages(updatedImages)
    setImageFiles(updatedImageFiles)
  }

  const removeExistingImage = (index) => {
    const updatedImages = existingImages.filter((_, i) => i !== index)
    setExistingImages(updatedImages)
  }

  const addNewFileInput = () => {
    document.getElementById("image-upload").click()
  }

  const onSubmit = async (values) => {
    if(imageFiles.length ===0 && existingImages.length ===0) return setImageError('Product Image is required')
    try {
      setSubmitting(true)

      console.log("Submitting form with values:", values)
      const token = user?.token || localStorage.getItem("token")
      console.log("Using token:", token ? "Token exists" : "No token found")

      const formData = new FormData()

      formData.append("title", values?.name)
      formData.append("price", values?.price)
      if (values?.oldPrice) {
        formData.append("oldPrice", values?.oldPrice)
      }
      formData.append("category", values?.category)
      formData.append("description", values?.description)
      formData.append("oldImages", JSON.stringify(existingImages.map((img) => img.split(BASE_URL)[1]))) 

      // Only append new images if there are any
      imageFiles?.forEach((file) => {
        formData.append("images", file)
      })

      // If all existing images were removed, send a flag to remove them
      if (product?.image && existingImages.length === 0) {
        formData.append("removeExistingImage", "true")
      }

      const response = await fetch(`https://twb.workbrink.com/api/products/${id}`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      })

      console.log("Response status:", response.status)

      if (!response.ok) {
        let errorMessage = "Failed to update product"
        try {
          const errorData = await response.json()
          errorMessage = errorData.message || errorMessage
        } catch (e) {
          // If parsing JSON fails, use the default error message
        }
        throw new Error(errorMessage)
      }

      toast.success("Product updated successfully")
      navigate("/adminshop")
    } catch (error) {
      console.error("Error updating product:", error)
      toast.error(error.message || "Failed to update product")
    } finally {
      setSubmitting(false)
    }
  }

  if (loading || loadingCategories) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-secondary"></div>
      </div>
    )
  }
  console.log(product);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Edit Product</h1>
        {product && <p className="text-gray-500">Editing: {product.title}</p>}
      </div>

      <div className="w-full">
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Product Name</label>
          <input
            type="text"
            placeholder="e.g. Caryophellene"
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
            {...register("name")}
          />
          {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-700 mb-1">Price ($)</label>
            <input
              type="number"
              step="0.01"
              placeholder="e.g. 12.99"
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
              {...register("price")}
            />
            {errors.price && <p className="text-red-500 text-sm mt-1">{errors.price.message}</p>}
          </div>

          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-700 mb-1">Quantity</label>
            <input
              type="number"
              defaultValue={1}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg"
              {...register("quantity")}
            />
            {errors.quantity && <p className="text-red-500 text-sm mt-1">{errors.quantity.message}</p>}
          </div>

          {/* <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-700 mb-1">Old Price ($) (Optional)</label>
            <input
              type="number"
              step="0.01"
              placeholder="e.g. 14.99"
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
              {...register("oldPrice")}
            />
            {errors.oldPrice && <p className="text-red-500 text-sm mt-1">{errors.oldPrice.message}</p>}
          </div> */}
        </div>

        <div className="flex flex-col mt-6">
          <label className="text-sm font-medium text-gray-700 mb-1">Category</label>
          <select
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 bg-white"
            {...register("category")}
          >
            <option value="">Select a category</option>
            {categories?.map((category) => (
                <option key={category?._id} value={category?._id}>
                  {category?.title}
                </option>
              ))}
          </select>
          {errors.category && <p className="text-red-500 text-sm mt-1">{errors.category.message}</p>}
        </div>

        <div className="flex flex-col mt-6">
          <label className="text-sm font-medium text-gray-700 mb-1">Description</label>
          <textarea
            placeholder="e.g. THC 10.0-16.0(2mg)3 CBD 0.0-1.0(mg)4"
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
            rows={4}
            {...register("description")}
          />
          {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description.message}</p>}
        </div>

        <div className="flex flex-col mt-6 relative">
          <label className="text-sm font-medium text-gray-700 mb-1">Product Images</label>
          <div className="flex flex-wrap gap-4">
            {/* Existing image */}
            {existingImages.length > 0 &&
              existingImages.map((src, index) => (
                <div key={`existing-${index}`} className="relative">
                  <img
                    src={src}
                    alt={`Existing thumbnail`}
                    className="w-20 h-20 object-contain rounded"
                    onError={(e) => {
                      e.target.onerror = null
                      e.target.src = demoProductImage
                    }}
                  />
                  <button
                    type="button"
                    onClick={()=>removeExistingImage(index)}
                    className="absolute top-1 right-1 bg-gray-800 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                  >
                    ×
                  </button>
                </div>
              ))}

            {/* New images */}
            {images &&
              images.length > 0 &&
              images.map((src, index) => (
                <div key={`new-${index}`} className="relative">
                  <img
                    src={src || "/placeholder.svg"}
                    alt={`Preview ${index + 1}`}
                    className="w-20 h-20 object-contain rounded"
                  />
                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    className="absolute top-1 right-1 bg-gray-800 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                  >
                    ×
                  </button>
                </div>
              ))}

            {/* Add new image button */}
            <div
              className="w-20 h-20 flex items-center justify-center border border-dashed rounded cursor-pointer"
              onClick={addNewFileInput}
            >
              <span className="text-gray-500 text-2xl">+</span>
            </div>
          </div>
          <input
            id="image-upload"
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="hidden"
            multiple
          />
        </div>

        {imageError &&  <p className="text-red-500 text-sm mt-1">{imageError}</p>}

        <div className="mt-8 flex items-center justify-end gap-4">
          <button
            type="button"
            className="px-6 py-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50"
            onClick={() => navigate("/adminshop")}
            disabled={submitting}
          >
            Cancel
          </button>
          <button
            type="button"
            className="px-6 py-2 bg-yellow-400 text-gray-800 rounded-lg hover:bg-yellow-500 flex items-center justify-center"
            onClick={handleSubmit(onSubmit)}
            disabled={submitting}
          >
            {submitting ? (
              <>
                <svg
                  className="animate-spin -ml-1 mr-2 h-4 w-4 text-gray-800"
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
                Updating...
              </>
            ) : (
              "Update Product"
            )}
          </button>
        </div>
      </div>
    </div>
  )
}

export default EditProduct

