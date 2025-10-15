"use client";

import { PlusCircle, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import SpinnerMini from "../../../core/components/SpinnerMini";
import { createProductCategory, fetchCategories, removeProdcutCategory } from "../../../store/categoriesSlice";

const ShopCategories = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newListName, setNewListName] = useState("");
  const [error, setError] = useState("");
  const { categories, loading: loadingCategories } = useSelector(state => state.categories)

  const dispatch = useDispatch();

  useEffect(() => {
    if (categories.length === 0) {
      dispatch(fetchCategories());
    }
  }, []);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      dispatch(removeProdcutCategory(id));
    }
  };

  const handleAddList = () => {
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setNewListName("");
    setError('')
  };

  const handleChange = (e) => {
    const value = e.target.value;
    const regex = /^[A-Za-z\s]*$/;

    if (!regex.test(value)) {
      setError("Only English letters and spaces are allowed.");
    } else {
      setError("");
    }

    if (regex.test(value) || value === "") {
      setNewListName(value);
    }
  };

  const handleModalSubmit = async () => {
    if (newListName.trim() === "") {
      return setError("Title is required.");
    }
    dispatch(createProductCategory({ title: newListName }));
    setIsModalOpen(false);
    setNewListName("");
    setError('')
  };

  return (
    <>
      <div className='p-6'>
        <div className='flex justify-between items-center'>
          <h1 className='text-2xl font-bold'>Shop Categories</h1>
          <button onClick={handleAddList} className='flex items-center px-4 py-2 bg-secondary text-white rounded-md hover:bg-secondary/90'>
            <PlusCircle size={18} className='mr-2' /> Add Category
          </button>
        </div>
        <div className='bg-white rounded-lg shadow-md overflow-hidden mt-4'>
          <div className='overflow-x-auto'>
            <table className='w-full'>
              <thead className='bg-gray-50'>
                <tr>
                  <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>Title</th>
                  <th className='px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider'>Actions</th>
                </tr>
              </thead>
              <tbody className='divide-y divide-gray-200'>
                {loadingCategories ? (
                  <SpinnerMini />
                ) : categories.length === 0 ? (
                  <p>No categories found</p>
                ) : (
                  categories.map((item) => (
                    <tr key={item.id} className='hover:bg-gray-50'>
                      <td className='px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900'>{item.title}</td>
                      <td className='px-6 py-4 whitespace-nowrap text-right text-sm font-medium'>
                        <div className='flex justify-end gap-2'>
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
            <h2 className='text-xl font-semibold mb-4'>Create New Category</h2>
            <input
              type='text'
              placeholder='Enter Title'
              className={`w-full p-2 border ${error ? "border-red-500" : "border-gray-300"} rounded-md mb-2`}
              value={newListName}
              onChange={handleChange}
            />
            {error && <p className='text-red-500 text-sm'>{error}</p>}
            <div className='flex justify-between'>
              <button onClick={handleModalClose} className='py-2 px-4 bg-gray-300 text-gray-700 rounded-md'>
                Cancel
              </button>
              <button onClick={handleModalSubmit} className='py-2 px-4 text-gray-700 rounded-md' style={{ backgroundColor: "#EFC368" }}>
                Create
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ShopCategories;
