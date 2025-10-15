"use client"

import { useCallback, useRef, useState } from "react"
import { useForm } from "react-hook-form"
import * as Yup from "yup"
import { yupResolver } from "@hookform/resolvers/yup"
import { toast } from "react-toastify"
import { useNavigate } from "react-router-dom"
import { Quill } from "react-quill"
import "react-quill/dist/quill.snow.css"
import ReactQuill from "react-quill"
import ImageResize from "quill-image-resize-module-react"
import { useSelector } from "react-redux"
import { CloudCog } from "lucide-react"

// Register Quill modules
Quill.register("modules/imageResize", ImageResize)
const Video = Quill.import("formats/video")
Quill.register(Video, true)

const CreateAdminBlog = () => {
  const [images, setImages] = useState([])
  const [imageFiles, setImageFiles] = useState([])
  const [value, setValue] = useState("")
  const [quilError, setQuilError] = useState("")
  const [imageError, setImageError] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const user = useSelector((state) => state.auth);
  
  const navigate = useNavigate()

  // Terpene types
  const terpeneTypes = ["General", "Linalool", "Myrcene", "Limonene", "Carophyllene", "Ocimene", "Terpinolene", "Humulene"]

  const validationSchema = Yup.object().shape({
    title: Yup.string()
      .trim()
      .matches(/^[a-zA-Z0-9\s.,!?-]+$/, "Title can only contain letters, numbers, and basic punctuation")
      .min(5, "Title must be at least 5 characters")
      .max(100, "Title cannot exceed 100 characters")
      .required("Title is required"),
    type: Yup.string()
      .trim()
      .required("Please select a type"),
  })

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    mode: "onTouched",
    resolver: yupResolver(validationSchema),
    defaultValues: {
      type: "", // Default empty value for the dropdown
    },
  })

  const handleImageChange = (e) => {
    const allowedTypes = ["image/png", "image/jpeg", "image/jpg", "image/webp", "video/mp4", "video/webm"]
    const maxSize = 5 * 1024 * 1024; // 5MB
    const files = Array.from(e.target.files)
    const updatedImages = [...images]
    const updatedImageFiles = [...imageFiles]
    
    // Clear previous errors
    setImageError("");

    files.forEach((file) => {
      if (!allowedTypes.includes(file.type)) {
        setImageError("Only PNG, JPG, JPEG, WEBP images and MP4, WEBM videos are allowed");
        return;
      }
      
      if (file.size > maxSize) {
        setImageError("File size should not exceed 5MB");
        return;
      }
      const reader = new FileReader()
      reader.onload = () => {
        updatedImages.push(reader.result)
        updatedImageFiles.push(file)
        setImages([...updatedImages])
        setImageFiles([...updatedImageFiles])
        setImageError('')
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
    // Reset previous errors
    setQuilError("");
    setImageError("");
    
    // Validate Quill content
    if (!value || value.trim() === '' || value === '<p><br></p>') {
      setQuilError("Content is required");
      return;
    }
    
    // Validate image
    if (imageFiles.length === 0) {
      setImageError("Please upload at least one image");
      return;
    }
    
    try {
      setIsSubmitting(true);
      const formData = new FormData();
  
      formData.append("title", values?.title);
      formData.append("categories", values?.type);
      formData.append("description", value);
      // formData.append("description", values?.description);
  
      // imageFiles?.forEach((file) => {
        formData.append("image", imageFiles[0]);
      // });
  
      const response = await fetch("https://twb.workbrink.com/api/blogs", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${user?.token}`, // Include Authorization header
        },
        body: formData, // No need to set Content-Type explicitly
      });
  
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to add blog");
      }
  
      toast.success("Blog added successfully");
      navigate("/dashboard/blogs");
    } catch (error) {
      toast.error(error.message || "Failed to add blog");
    } finally {
      setIsSubmitting(false);
    }
  };
  

  const quillRef = useRef(null)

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
      parchment: Quill.import("parchment"),
      modules: ["Resize", "DisplaySize"],
    },
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Create New Blog</h1>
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
          className={`w-full px-4 py-2 border ${errors.type ? 'border-red-500' : 'border-gray-200'} rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400`}
          {...register("type")}
        >
          <option value="">Select Type</option>
          {terpeneTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
        {errors.type && <p className="text-red-500 text-sm mt-1">{errors.type.message}</p>}
      </div>

      <div className="flex flex-col mb-4">
        <label className="text-sm font-medium text-gray-700 mb-1">Thumbnail</label>
        <div className="flex flex-wrap gap-4">
          {images && images.length > 0 ? (
            images.map((src, index) => (
              <div key={index} className="relative">
                <img
                  src={src || "/placeholder.svg"}
                  alt={`Preview ${index + 1}`}
                  className="w-20 h-20 object-contain rounded"
                />
                <button
                  type="button"
                  onClick={() => removeImage(index)}
                  className="absolute top-1 right-1 bg-gray-800 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs hover:bg-red-500 transition-colors"
                  aria-label="Remove image"
                >
                  ×
                </button>
              </div>
            ))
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
                  <p className="text-xs text-gray-500 mt-1">PNG, JPG, JPEG, WEBP, MP4, WEBM (max 5MB)</p>
                </div>
              </div>
              <input
                id="image-upload"
                type="file"
                accept="image/*,video/*"
                onChange={handleImageChange}
                className="hidden"
              />
            </div>
          )}
        </div>
        {imageError && <p className="text-red-500 text-sm mt-1">{imageError}</p>}
      </div>

      <div className="flex flex-col mb-6">
        <label className="text-sm font-medium text-gray-700 mb-1">Content</label>
        <div className={`bg-white border ${quilError ? 'border-red-500' : 'border-gray-200'} rounded-lg overflow-hidden`}>
          <ReactQuill
            theme="snow"
            value={value}
            onChange={(content) => {
              setValue(content);
              if (content.trim() !== '' && content !== '<p><br></p>') {
                setQuilError('');
              }
            }}
            modules={modules}
            className="h-64 min-h-[200px]"
            ref={quillRef}
            placeholder="Write your blog content here..."
          />
        </div>
        {quilError && <p className="text-red-500 text-sm mt-1">{quilError}</p>}
      </div>

      <div className="mt-8 flex items-center justify-end gap-4">
        <button
          type="button"
          className="px-6 py-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
          onClick={() => navigate("/dashboard/blogs")}
          disabled={isSubmitting}
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-6 py-2 bg-yellow-400 text-gray-800 rounded-lg hover:bg-yellow-500 flex items-center justify-center min-w-[120px] transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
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
              Submitting...
            </>
          ) : (
            "Create Blog"
          )}
        </button>
      </div>
      </form>
    </div>
  )
}

export default CreateAdminBlog

