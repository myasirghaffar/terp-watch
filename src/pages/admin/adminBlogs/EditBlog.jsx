"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { useSelector } from "react-redux"
import { toast } from "react-toastify"
import ReactQuill from "react-quill"
import "react-quill/dist/quill.snow.css"
import { useForm } from "react-hook-form"
import * as Yup from "yup"
import { yupResolver } from "@hookform/resolvers/yup"
import Quill from "quill"

const EditBlog = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [blog, setBlog] = useState(null)
  const [content, setContent] = useState("")
  const [images, setImages] = useState([])
  const [imageFiles, setImageFiles] = useState([])
  const [existingImages, setExistingImages] = useState([])
  const user = useSelector((state) => state.auth)
  console.log("data in user",user)
  const quillRef = useRef(null)
  const [quilError, setQuilError] = useState("")
  const [imageError, setImageError] = useState("")

  // Terpene types - same as in CreateAdminBlog
  const terpeneTypes = ["General", "Linalool", "Myrcene", "Limonene", "Carophyllene", "Ocimene", "Terpinolene", "Humulene"]

  const validationSchema = Yup.object().shape({
    title: Yup.string()
      .trim()
      .matches(/^[a-zA-Z0-9\s.,!?-]+$/, "Title can only contain letters, numbers, and basic punctuation")
      .min(5, "Title must be at least 5 characters")
      .max(100, "Title cannot exceed 100 characters")
      .required("Title is required"),
    categories: Yup.string()
      .trim()
      .required("Please select a type"),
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

  // Fetch blog data
  useEffect(() => {
    const fetchBlog = async () => {
      try {
        setLoading(true)
        

        const response = await fetch(`https://twb.workbrink.com/api/blogs/${id}`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${user?.token}`,
            "Content-Type": "application/json",
          },
        })

        if (!response.ok) {
          const errorData = await response.json()
          throw new Error(errorData.message || "Failed to fetch blog")
        }

        const data = await response.json()
        setBlog(data.blog)

        // Set form values
        setValue("title", data.blog.title)

        // Ensure the type value matches one of the options in the dropdown
        if (data.blog.categories) {
          // Find the closest match in the terpeneTypes array (case-insensitive)
          const matchedType = terpeneTypes.find((type) => type.toLowerCase() === data.blog.categories.toLowerCase())
          setValue("categories", matchedType || data.blog.categories)
        }

        // Set content for the editor
        setContent(data.blog.description || "")

        // Set existing images
        if (data.blog.image) {
          setExistingImages([`https://twb.workbrink.com/${data.blog.image}`])
          setValue("image", data.blog.image)
        }
      } catch (error) {
        console.error("Error fetching blog:", error)
        toast.error(error.message || "Failed to fetch blog")
        navigate("/dashboard/blogs")
      } finally {
        setLoading(false)
      }
    }

    if (id) {
      fetchBlog()
    }
  }, [id, user, navigate, setValue])

  const handleImageChange = (e) => {
    const allowedTypes = ["image/png", "image/jpeg", "image/jpg", "image/webp"]
    const maxSize = 5 * 1024 * 1024; // 5MB
    
    // Clear previous errors
    setImageError("");

    // Only take the first file if multiple are selected
    const file = e.target.files[0];
    
    if (!file) return;

    if (!allowedTypes.includes(file.type)) {
      setImageError("Only PNG, JPG, JPEG, WEBP images are allowed");
      return;
    }
    
    if (file.size > maxSize) {
      setImageError("File size should not exceed 5MB");
      return;
    }
    
    const reader = new FileReader()
    reader.onload = () => {
      // Only keep one image at a time
      setImages([reader.result])
      setImageFiles([file])
    }
    reader.readAsDataURL(file)
    
    // Reset file input to allow re-uploading the same file
    e.target.value = null;
  }

  const removeImage = () => {
    setImages([])
    setImageFiles([])
  }

  const removeExistingImage = () => {
    setExistingImages([]);
    // Clear any existing new images when removing the existing one
    setImages([]);
    setImageFiles([]);
  }

  const addNewFileInput = () => {
    // Only allow upload if there are no existing or new images
    if (existingImages.length === 0 && images.length === 0) {
      document.getElementById("image-upload").click();
    }
  }

  const handleImageUpload = useCallback(async () => {
    const input = document.createElement("input")
    input.setAttribute("type", "file")
    input.setAttribute("accept", "image/*,video/*")
    input.click()

    input.onchange = async () => {
      const file = input.files[0]
      if (file) {
        const quill = quillRef.current?.getEditor()
        const range = quill.getSelection()

        if (file.type.startsWith("image/")) {
          const reader = new FileReader()
          reader.readAsDataURL(file)
          reader.onload = () => {
            quill.insertEmbed(range.index, "image", reader.result)
          }
        } else if (file.type.startsWith("video/")) {
          const videoURL = URL.createObjectURL(file)
          quill.insertEmbed(range.index, "video", videoURL)
        } else {
          toast.error("Unsupported file type selected.")
        }
      } else {
        toast.error("No file selected.")
      }
    }
  }, [])

  const modules = {
    toolbar: {
      container: [
        [{ header: [1, 2, 3, 4, 5, 6, false] }],
        [{ list: "ordered" }, { list: "bullet" }],
        [{ align: [] }],
        ["bold", "italic", "underline", "strike"],
        ["link", "image", "video", "code-block"],
        [{ color: [] }, { background: [] }],
        ["blockquote", "code-block"],
        [{ indent: "-1" }, { indent: "+1" }],
        ["clean"],
      ],
      handlers: {
        image: handleImageUpload,
      },
      imageDrop: true,
    },
    imageResize: {
      parchment: Quill?.import && Quill.import("parchment"),
      modules: ["Resize", "DisplaySize"],
    },
  }

  const onSubmit = async (values) => {
    // Reset previous errors
    setQuilError("");
    setImageError("");
    
    // Validate Quill content
    if (!content || content.trim() === '' || content === '<p><br></p>') {
      setQuilError("Content is required");
      return;
    }
    
    // Validate image
    if (imageFiles.length === 0 && existingImages.length === 0) {
      setImageError("Please upload at least one image");
      return;
    }
    try {
      setSubmitting(true)

      const token = user?.token || localStorage.getItem("token")
      
      // Check if content is empty
      if (!content.trim()) {
        toast.error("Content cannot be empty")
        setSubmitting(false)
        return
      }

      const formData = new FormData()

      formData.append("title", values.title)
      formData.append("categories", values.categories)
      formData.append("description", content) // Use content as description

      // Only append new images if there are any
      imageFiles.forEach((file) => {
        formData.append("image", file)
      })

      // If all existing images were removed, send a flag to remove them
      if (blog?.image && existingImages.length === 0) {
        formData.append("removeExistingImage", "true")
      }

      const response = await fetch(`https://twb.workbrink.com/api/blogs/${id}`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || "Failed to update blog")
      }

      toast.success("Blog updated successfully")
      navigate("/dashboard/blogs")
    } catch (error) {
      console.error("Error updating blog:", error)
      toast.error(error.message || "Failed to update blog")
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
        <h1 className="text-2xl font-bold">Edit Blog</h1>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="w-full">
        <div className="flex flex-col mb-4">
          <label className="text-sm font-medium text-gray-700 mb-1">Title</label>
          <input
            type="text"
            placeholder="e.g. Awesome day..."
            className={`w-full px-4 py-2 border ${errors.title ? 'border-red-500' : 'border-gray-200'} rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400`}
            {...register("title")}
          />
          {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>}
        </div>

        {/* Terpene Type Dropdown */}
        <div className="flex flex-col mb-4">
          <label className="text-sm font-medium text-gray-700 mb-1">Type</label>
          <select
            className={`w-full px-4 py-2 border ${errors.categories ? 'border-red-500' : 'border-gray-200'} rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400`}
            {...register("categories")}
          >
            <option value="">Select Type</option>
            {terpeneTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errors.categories && <p className="text-red-500 text-sm mt-1">{errors.categories.message}</p>}
        </div>

        <div className="flex flex-col mb-4">
          <label className="text-sm font-medium text-gray-700 mb-1">Thumbnail</label>
          <div className="flex flex-wrap gap-4">
            {existingImages.length > 0 ? (
              <div className="relative">
                <img
                  src={existingImages[0]}
                  alt="Blog thumbnail"
                  className="w-24 h-24 object-cover rounded"
                />
                <button
                  type="button"
                  onClick={removeExistingImage}
                  className="absolute top-1 right-1 bg-gray-800 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm hover:bg-red-500 transition-colors"
                  aria-label="Remove image"
                  title="Remove image"
                >
                  ×
                </button>
              </div>
            ) : images.length > 0 ? (
              <div className="relative">
                <img
                  src={images[0]}
                  alt="New thumbnail preview"
                  className="w-24 h-24 object-cover rounded"
                />
                <button
                  type="button"
                  onClick={removeImage}
                  className="absolute top-1 right-1 bg-gray-800 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm hover:bg-red-500 transition-colors"
                  aria-label="Remove image"
                  title="Remove image"
                >
                  ×
                </button>
              </div>
            ) : (
              <div className="w-full">
                <div 
                  className={`w-full p-6 border-2 border-dashed ${imageError ? 'border-red-500' : 'border-gray-300'} rounded-lg text-center cursor-pointer hover:bg-gray-50 transition-colors`}
                  onClick={addNewFileInput}
                >
                  <div className="flex flex-col items-center justify-center">
                    <svg className="w-12 h-12 text-gray-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                    </svg>
                    <p className="text-sm text-gray-600">Click to upload or drag and drop</p>
                    <p className="text-xs text-gray-500 mt-1">PNG, JPG, JPEG, WEBP (max 5MB)</p>
                  </div>
                </div>
              </div>
            )}
          </div>
          {imageError && <p className="text-red-500 text-sm mt-1">{imageError}</p>}
          <input
            id="image-upload"
            type="file"
            accept="image/*,video/*"
            onChange={handleImageChange}
            className="hidden"
            multiple
          />
        </div>

        <div className="flex flex-col mt-6 relative">
          <label className="text-sm font-medium text-gray-700 mb-1">Content</label>
          <div className="border border-gray-200 rounded-lg overflow-hidden">
            <ReactQuill
              value={content}
              onChange={(e)=>{
                setContent(e)
                setQuilError("")
              }}
              modules={modules}
              formats={[
                "header",
                "font",
                "list",
                "align",
                "bold",
                "italic",
                "underline",
                "strike",
                "link",
                "image",
                "video",
                "color",
                "background",
                "blockquote",
                "code-block",
                "indent",
              ]}
              ref={quillRef}
              placeholder="Write something amazing..."
              className="h-64"
            />
          </div>
          {quilError?.length > 0 && <p className="text-red-500 text-sm mt-1">{quilError}</p>}
        </div>

        <div className="mt-8 flex items-center justify-end gap-4">
          <button
            type="button"
            className="px-6 py-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50"
            onClick={() => navigate("/dashboard/blogs")}
            disabled={submitting}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-6 py-2 bg-yellow-400 text-gray-800 rounded-lg hover:bg-yellow-500 flex items-center justify-center"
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
              "Update Blog"
            )}
          </button>
        </div>
      </form>
    </div>
  )
}

export default EditBlog