"use client";

import { Edit, Trash2, PlusCircle, Upload, Link as LinkIcon } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import SpinnerMini from "../../../core/components/SpinnerMini";
import { fetchTerpenesList, createTerpene, editTerpene, removeTerpene } from "../../../store/terpenesSlice";
import { IMAGE_BASE_URL } from "../../../axios/axios";

const TerpenesListManager = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTerpene, setNewTerpene] = useState({
    name: "",
    image: null,
    type: "",
    link: ""
  });
  const [imagePreview, setImagePreview] = useState(null);
  const [error, setError] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const fileInputRef = useRef();
  
  const { terpenesList, loading } = useSelector((state) => state.terpenesList);

  const dispatch = useDispatch();

  useEffect(() => {
    console.log("TerpenesListManager: Fetching terpenes list");
    dispatch(fetchTerpenesList());
  }, [dispatch]);

  // Function to get the image URL
  const getImageUrl = (item) => {
    if (!item || !item.image) {
      return 'https://via.placeholder.com/48x48?text=No+Image';
    }
    
    if (item.image.startsWith('http')) {
      return item.image;
    }
    
    // Use direct URL construction - API is returning paths like "/uploads/..."
    return "https://twb.workbrink.com" + item.image;
  };

  const handleEdit = (id) => {
    const terpene = terpenesList.find(t => t._id === id);
    if (terpene) {
      setNewTerpene({
        name: terpene.name,
        image: null,
        type: terpene.type,
        link: terpene.link || ""
      });
      setImagePreview(getImageUrl(terpene));
      setIsEditing(true);
      setEditingId(id);
      setIsModalOpen(true);
    }
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this terpene?")) {
      dispatch(removeTerpene(id))
        .then(() => {
          // Refresh the terpenes list after deletion
          dispatch(fetchTerpenesList());
        });
    }
  };

  const handleAddTerpene = () => {
    setIsEditing(false);
    setEditingId(null);
    setNewTerpene({ name: "", image: null, type: "", link: "" });
    setImagePreview(null);
    setError("");
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setNewTerpene({ name: "", image: null, type: "", link: "" });
    setImagePreview(null);
    setError("");
    setIsEditing(false);
    setEditingId(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setNewTerpene(prev => ({ ...prev, image: file }));
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewTerpene(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (error) setError("");
  };

  const validateForm = () => {
    if (!newTerpene.name.trim()) {
      setError("Terpene name is required.");
      return false;
    }
    if (!newTerpene.type.trim()) {
      setError("Terpene type is required.");
      return false;
    }
    if (!newTerpene.image && !imagePreview && !isEditing) {
      setError("Terpene image is required.");
      return false;
    }
    return true;
  };

  const handleModalSubmit = async () => {
    if (!validateForm()) return;

    try {
      const terpeneData = {
        name: newTerpene.name.trim(),
        type: newTerpene.type.trim(),
        image: newTerpene.image,
        link: newTerpene.link.trim()
      };

      if (isEditing) {
        // Update existing terpene
        await dispatch(editTerpene({ ...terpeneData, _id: editingId }));
      } else {
        // Add new terpene
        await dispatch(createTerpene(terpeneData));
      }
      
      // After successful creation/update, refresh the list
      dispatch(fetchTerpenesList());
      
      handleModalClose();
    } catch (error) {
      setError("Failed to save terpene. Please try again.");
    }
  };

  return (
    <>
      <div className='p-6'>
        <div className='flex justify-between items-center'>
          <h1 className='text-2xl font-bold'>Terpene List Manager</h1>
          <button onClick={handleAddTerpene} className='flex items-center px-4 py-2 bg-secondary text-black rounded-md hover:bg-secondary/90'>
            <PlusCircle size={18} className='mr-2' /> Add Terpene
          </button>
        </div>
        <div className='bg-white rounded-lg shadow-md overflow-hidden mt-4'>
          <div className='overflow-x-auto'>
            <table className='w-full'>
              <thead className='bg-gray-50'>
                <tr>
                  <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>Image</th>
                  <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>Name</th>
                  <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>Type</th>
                  <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>Link</th>
                  <th className='px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider'>Actions</th>
                </tr>
              </thead>
              <tbody className='divide-y divide-gray-200'>
                {loading ? (
                  <tr>
                    <td colSpan="5" className="px-6 py-4">
                      <SpinnerMini />
                    </td>
                  </tr>
                ) : terpenesList.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="px-6 py-4 text-center text-gray-500">
                      No terpenes found
                    </td>
                  </tr>
                ) : (
                  terpenesList.map((item) => (
                    <tr key={item._id} className='hover:bg-gray-50'>
                      <td className='px-6 py-4 whitespace-nowrap'>
                        <img 
                          src={getImageUrl(item)} 
                          alt={item.name}
                          className='w-12 h-12 object-cover rounded-md'
                          onError={(e) => {
                            console.error(`Failed to load image: ${getImageUrl(item)}`);
                            e.target.onerror = null; // Prevent infinite loop
                            e.target.src = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0OCIgaGVpZ2h0PSI0OCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiM5Y2EzYWYiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1pbWFnZSI+PHJlY3QgaWQ9ImxpbmUiIHdpZHRoPSIxOCIgaGVpZ2h0PSIxOCIgeD0iMyIgeT0iMyIgcng9IjIiIHJ5PSIyIj48L3JlY3Q+PGNpcmNsZSBjeD0iOC41IiBjeT0iOC41IiByPSIxLjUiPjwvY2lyY2xlPjxwb2x5bGluZSBwb2ludHM9IjIxIDEzLjg1IDIxIDE1IDE4IDE1IDE0IDIwLjg1IDE3LjI1IDE1IDE1IDE1IDEyIDEyLjAxIDExLjk5IDEyLjAxIDQgMjAiPjwvcG9seWxpbmU+PC9zdmc+';
                          }}
                        />
                      </td>
                      <td className='px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900'>{item.name}</td>
                      <td className='px-6 py-4 whitespace-nowrap text-sm text-gray-500'>{item.type}</td>
                      <td className='px-6 py-4 whitespace-nowrap text-sm text-gray-500'>
                        {item.link ? (
                          <a href={item.link} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:text-blue-700 flex items-center">
                            <LinkIcon size={14} className="mr-1" /> Link
                          </a>
                        ) : (
                          "-"
                        )}
                      </td>
                      <td className='px-6 py-4 whitespace-nowrap text-right text-sm font-medium'>
                        <div className='flex justify-end gap-2'>
                          <button onClick={() => handleEdit(item._id)} className='p-1 text-blue-600 hover:text-blue-900'>
                            <Edit size={16} />
                          </button>
                          <button onClick={() => handleDelete(item._id)} className='p-1 text-red-600 hover:text-red-900'>
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <div className='fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50' onClick={handleModalClose}>
          <div className='bg-white p-6 rounded-lg shadow-lg w-full max-w-md' onClick={(e) => e.stopPropagation()}>
            <h2 className='text-xl font-semibold mb-4'>
              {isEditing ? 'Edit Terpene' : 'Add New Terpene'}
            </h2>
            
            <div className='space-y-4'>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>Terpene Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter terpene name"
                  className={`w-full p-2 border ${
                    error && !newTerpene.name.trim() ? "border-red-500" : "border-gray-300"
                  } rounded-md`}
                  value={newTerpene.name}
                  onChange={handleInputChange}
                />
              </div>

              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>Terpene Type</label>
                <input
                  type="text"
                  name="type"
                  placeholder="Enter terpene type"
                  className={`w-full p-2 border ${
                    error && !newTerpene.type.trim() ? "border-red-500" : "border-gray-300"
                  } rounded-md`}
                  value={newTerpene.type}
                  onChange={handleInputChange}
                />
              </div>

              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>Link (Optional)</label>
                <input
                  type="text"
                  name="link"
                  placeholder="Enter link URL"
                  className="w-full p-2 border border-gray-300 rounded-md"
                  value={newTerpene.link}
                  onChange={handleInputChange}
                />
              </div>

              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>Terpene Image</label>
                <div className='flex items-center space-x-2'>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    ref={fileInputRef}
                    className='hidden'
                    id="image-upload"
                  />
                  <label
                    htmlFor="image-upload"
                    className='flex items-center px-3 py-2 border border-gray-300 rounded-md cursor-pointer hover:bg-gray-50'
                  >
                    <Upload size={16} className='mr-2' />
                    {isEditing ? 'Change Image' : 'Choose Image'}
                  </label>
                </div>
                {imagePreview && (
                  <div className='mt-2'>
                    <img 
                      src={imagePreview} 
                      alt="Preview" 
                      className='w-20 h-20 object-cover rounded-md border'
                      onError={(e) => {
                        console.error(`Failed to load image preview: ${imagePreview}`);
                        e.target.onerror = null; // Prevent infinite loop
                        e.target.src = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MCIgaGVpZ2h0PSI4MCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiM5Y2EzYWYiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1pbWFnZSI+PHJlY3QgaWQ9ImxpbmUiIHdpZHRoPSIxOCIgaGVpZ2h0PSIxOCIgeD0iMyIgeT0iMyIgcng9IjIiIHJ5PSIyIj48L3JlY3Q+PGNpcmNsZSBjeD0iOC41IiBjeT0iOC41IiByPSIxLjUiPjwvY2lyY2xlPjxwb2x5bGluZSBwb2ludHM9IjIxIDEzLjg1IDIxIDE1IDE4IDE1IDE0IDIwLjg1IDE3LjI1IDE1IDE1IDE1IDEyIDEyLjAxIDExLjk5IDEyLjAxIDQgMjAiPjwvcG9seWxpbmU+PC9zdmc+';
                      }}
                    />
                  </div>
                )}
              </div>

              {error && <p className="text-red-500 text-sm">{error}</p>}
            </div>

            <div className='flex justify-between mt-6'>
              <button onClick={handleModalClose} className='py-2 px-4 bg-gray-300 text-gray-700 rounded-md'>
                Cancel
              </button>
              <button onClick={handleModalSubmit} className='py-2 px-4 text-gray-700 rounded-md' style={{ backgroundColor: "#EFC368" }}>
                {isEditing ? 'Update' : 'Create'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default TerpenesListManager; 