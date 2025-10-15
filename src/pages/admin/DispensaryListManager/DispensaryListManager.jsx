import { Edit, Trash2, PlusCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { createDispensaryCategory, fetchDispensaryList, removeDispensaryCategory, editDispensaryCategory } from "../../../store/dispensarySlice";
import { useDispatch, useSelector } from "react-redux";
import SpinnerMini from "../../../core/components/SpinnerMini";

const DispensaryListManager = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newListName, setNewListName] = useState("");
  const [newListUrl, setNewListUrl] = useState("");
  const [error, setError] = useState("");
  const { dispensaryList, loading } = useSelector((state) => state.dispensaryList);

  // Edit modal state
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editListName, setEditListName] = useState("");
  const [editListUrl, setEditListUrl] = useState("");
  const [editError, setEditError] = useState("");
  const [editingId, setEditingId] = useState(null);

  const dispatch = useDispatch();

  useEffect(() => {
    if (dispensaryList.length === 0) {
      dispatch(fetchDispensaryList());
    }
  }, []);

  const handleEdit = (id) => {
    const item = dispensaryList.find((d) => d.id === id || d._id === id);
    if (item) {
      setEditingId(item.id || item._id);
      setEditListName(item.name || "");
      setEditListUrl(item.url || "");
      setEditError("");
      setIsEditModalOpen(true);
    }
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      dispatch(removeDispensaryCategory(id))
    }
  };

  const handleAddList = () => {
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setNewListName("");
    setNewListUrl("");
    setError('')
  };

  const handleChange = (e) => {
    const value = e.target.value;
    const regex = /^[A-Za-z\s]*$/;

    if (!regex.test(value)) {
      setError("Only English letters and spaces are allowed.");
    } else {
      setError(""); // Clear error if valid
    }

    if (regex.test(value) || value === "") {
      setNewListName(value);
    }
  };

  const handleModalSubmit = async () => {
    if (newListName.trim() === "") {
     return setError("Title is required.");
    }
    if (newListName.trim() !== "") {
      // newListName
      dispatch(createDispensaryCategory({ name: newListName, url: newListUrl }));
      setIsModalOpen(false);
      setNewListName("");
      setNewListUrl("");
      setError('')
    }
  };

  // Edit modal handlers
  const handleEditModalClose = () => {
    setIsEditModalOpen(false);
    setEditingId(null);
    setEditListName("");
    setEditListUrl("");
    setEditError("");
  };

  const handleEditChange = (e) => {
    const value = e.target.value;
    const regex = /^[A-Za-z\s]*$/;

    if (!regex.test(value)) {
      setEditError("Only English letters and spaces are allowed.");
    } else {
      setEditError("");
    }

    if (regex.test(value) || value === "") {
      setEditListName(value);
    }
  };

  const handleEditModalSubmit = async () => {
    if (editListName.trim() === "") {
      return setEditError("Title is required.");
    }

    await dispatch(
      editDispensaryCategory({ id: editingId, name: editListName.trim(), url: editListUrl.trim() })
    );
    handleEditModalClose();
  };

  return (
    <>
      <div className='p-6'>
        <div className='flex justify-between items-center'>
          <h1 className='text-2xl font-bold'>Dispensary List Manager</h1>
          <button onClick={handleAddList} className='flex items-center px-4 py-2 bg-secondary text-black rounded-md hover:bg-secondary/90'>
            <PlusCircle size={18} className='mr-2' /> Add New Dispensary
          </button>
        </div>
        <div className='bg-white rounded-lg shadow-md overflow-hidden mt-4'>
          <div className='overflow-x-auto'>
            <table className='w-full'>
              <thead className='bg-gray-50'>
                <tr>
                  <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>Title</th>
                  <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>URL</th>
                  <th className='px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider'>Actions</th>
                </tr>
              </thead>
              <tbody className='divide-y divide-gray-200'>
                {loading ? (
                  <SpinnerMini />
                ) : dispensaryList.length === 0 ? (
                  <p>No data found</p>
                ) : (
                  dispensaryList.map((item) => (
                    <tr key={item.id} className='hover:bg-gray-50'>
                      <td className='px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900'>{item.name}</td>
                      <td className='px-6 py-4 whitespace-nowrap text-sm text-gray-500'>
                        {item.url ? (
                          <a 
                            href={item.url} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:text-blue-900 truncate max-w-xs block"
                          >
                            {item.url}
                          </a>
                        ) : (
                          <span className="text-gray-400">No URL provided</span>
                        )}
                      </td>
                      <td className='px-6 py-4 whitespace-nowrap text-right text-sm font-medium'>
                        <div className='flex justify-end gap-2'>
                          <button onClick={() => handleEdit(item.id || item._id)} className='p-1 text-blue-600 hover:text-blue-900'>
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
            <h2 className='text-xl font-semibold mb-4'>Create New Dispensary</h2>
            <input
              type="text"
              placeholder="Enter Dispensary Name"
              className={`w-full p-2 border ${
                error ? "border-red-500" : "border-gray-300"
              } rounded-md mb-2`}
              value={newListName}
              onChange={handleChange}
            />
            <input
              type="url"
              placeholder="Enter Dispensary URL (optional)"
              className="w-full p-2 border border-gray-300 rounded-md mb-2"
              value={newListUrl}
              onChange={(e) => setNewListUrl(e.target.value)}
            />
            {error && <p className="text-red-500 text-sm">{error}</p>}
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

      {isEditModalOpen && (
        <div className='fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50' onClick={handleEditModalClose}>
          <div className='bg-white p-6 rounded-lg shadow-lg w-full max-w-md' onClick={(e) => e.stopPropagation()}>
            <h2 className='text-xl font-semibold mb-4'>Edit Dispensary</h2>
            <div className='space-y-3'>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>Title</label>
                <input
                  type="text"
                  placeholder="Enter Dispensary Name"
                  className={`w-full p-2 border ${
                    editError ? "border-red-500" : "border-gray-300"
                  } rounded-md`}
                  value={editListName}
                  onChange={handleEditChange}
                />
              </div>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>Link (Optional)</label>
                <input
                  type="url"
                  placeholder="Enter Dispensary URL (optional)"
                  className="w-full p-2 border border-gray-300 rounded-md"
                  value={editListUrl}
                  onChange={(e) => setEditListUrl(e.target.value)}
                />
              </div>
            </div>
            {editError && <p className="text-red-500 text-sm">{editError}</p>}
            <div className='flex justify-between mt-2'>
              <button onClick={handleEditModalClose} className='py-2 px-4 bg-gray-300 text-gray-700 rounded-md'>
                Cancel
              </button>
              <button onClick={handleEditModalSubmit} className='py-2 px-4 text-gray-700 rounded-md' style={{ backgroundColor: "#EFC368" }}>
                Update
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default DispensaryListManager;
