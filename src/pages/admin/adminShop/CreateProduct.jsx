"use client"

import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { toast } from "react-toastify"
import { useForm } from "react-hook-form"
import * as Yup from "yup"
import { yupResolver } from "@hookform/resolvers/yup"
import { fetchCategories } from "../../../store/categoriesSlice"

const CreateProduct = () => {
  const navigate = useNavigate()
  const [submitting, setSubmitting] = useState(false)
  const [images, setImages] = useState([])
  const [imageFiles, setImageFiles] = useState([])
  const [imageError, setImageError] = useState('')
  const user = useSelector((state) => state.auth)
  const { categories, loading } = useSelector(state => state.categories)
  const dispatch = useDispatch()

  useEffect(() => {
      if(!categories?.length) dispatch(fetchCategories());
     }, [dispatch]);

  const validationSchema = Yup.object().shape({
    name: Yup.string().trim().required("Product name is required"),
    price: Yup.number().transform((value, originalValue) => (originalValue === "" ? null : value)).required("Price is required").positive("Price must be positive"),
    category: Yup.string().trim().required("Category is required"),
    description: Yup.string().trim().required("Description is required"),
    quantity: Yup.number().transform((value, originalValue) => (originalValue === "" ? null : value)).required("Quantity is required").min(1, "Quantity must be greater than 0"),
  })

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    mode: "onTouched",
    resolver: yupResolver(validationSchema),
  })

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

  const addNewFileInput = () => {
    document.getElementById("image-upload").click()
  }

  const onSubmit = async (values) => {
    if(imageFiles.length === 0)  return setImageError('Please upload at least one image.')
    try {
      setSubmitting(true)
      const token = user?.token || localStorage.getItem("token")

      const formData = new FormData()
      formData.append("title", values.name)
      formData.append("price", values.price)
      formData.append("quantity", values.quantity)
      if (values.oldPrice) {
        formData.append("oldPrice", values.oldPrice)
      }
      formData.append("category", values.category)
      formData.append("description", values.description)

      imageFiles.forEach((file) => {
        formData.append("images", file)
      })

      const response = await fetch(`https://twb.workbrink.com/api/products/create`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || "Failed to create product")
      }

      toast.success("Product created successfully")
      navigate("/adminshop")
      reset()
      setImages([])
      setImageFiles([])
    } catch (error) {
      console.error("Error creating product:", error)
      toast.error(error.message || "Failed to create product")
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-secondary"></div>
      </div>
    )
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Create Product</h1>
      </div>

      <div className="w-full">
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Product Name</label>
          <input
            type="text"
            placeholder="e.g. Caryophellene"
            className="w-full px-4 py-2 border border-gray-200 rounded-lg"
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
              className="w-full px-4 py-2 border border-gray-200 rounded-lg"
              {...register("price")}
            />
            {errors.price && <p className="text-red-500 text-sm mt-1">{errors.price.message}</p>}
          </div>

          {/* <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-700 mb-1">Old Price ($) (Optional)</label>
            <input
              type="number"
              step="0.01"
              className="w-full px-4 py-2 border border-gray-200 rounded-lg"
              {...register("oldPrice")}
            />
            {errors.oldPrice && <p className="text-red-500 text-sm mt-1">{errors.oldPrice.message}</p>}
          </div> */}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <div className="flex flex-col">

            <label className="text-sm font-medium text-gray-700 mb-1">Category</label>
            <select className="w-full px-4 py-2 border border-gray-200 rounded-lg" {...register("category")}>
              <option value="">Select a category</option>
              {categories?.map((category) => (
                <option key={category?._id} value={category?._id}>
                  {category?.title}
                </option>
              ))}
            </select>
            {errors.category && <p className="text-red-500 text-sm mt-1">{errors.category.message}</p>}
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
        </div>

        <div className="flex flex-col mt-6">
          <label className="text-sm font-medium text-gray-700 mb-1">Description</label>
          <textarea
            className="w-full px-4 py-2 border border-gray-200 rounded-lg"
            rows={4}
            {...register("description")}
          />
          {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description.message}</p>}
        </div>

        <div className="flex flex-col mt-6 relative">
          <label className="text-sm font-medium text-gray-700 mb-1">Product Images</label>
          <div className="flex flex-wrap gap-4">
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
        {imageError && <p className="text-red-500 text-sm mt-1">{imageError}</p>}
        <div className="mt-8 flex items-center justify-end gap-4">
          <button type="button" className="px-6 py-2 border border-gray-200 rounded-lg" onClick={() => navigate("/adminshop")} disabled={submitting}>
            Cancel
          </button>
          <button type="button" className="px-6 py-2 bg-yellow-400 text-gray-800 rounded-lg" onClick={handleSubmit(onSubmit)} disabled={submitting}>
            {submitting ? "Creating..." : "Create Product"}
          </button>
        </div>
      </div>
    </div>
  )
}

export default CreateProduct
