"use client";

import { useEffect, useState } from "react";
import { Download, Search, Plus, Edit, Trash2 } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import axiosInstance from "../../../axios/axios";
import Modal from "./Modal";
import { Spinner } from "flowbite-react";
import SpinnerMini from "../../../core/components/SpinnerMini";
import { useDispatch, useSelector } from "react-redux";
import { fetchDispensaryList } from "../../../store/dispensarySlice";

const tableData = [
  {
    id: 1,
    strain: "Animal Burnie (H)",
    terpenes: "2.39",
    thc: "21.4",
    information: "Caryophyllene, linalool, limonene",
  },
  {
    id: 2,
    strain: "Animal Larry (I)",
    terpenes: "3.17",
    thc: "22.7",
    information: "Myrcene, caryophyllene, linalool",
  },
  {
    id: 3,
    strain: "Apples N Bananas x Pancake Jealousy (H)",
    terpenes: "2.33",
    thc: "21.2",
    information: "Myrcene, caryophyllene, pinene",
  },
  {
    id: 4,
    strain: "Banana Dulce (I)",
    terpenes: "1.07",
    thc: "21.2",
    information: "Myrcene, caryophyllene, limonene",
  },
  {
    id: 5,
    strain: "Bittersweet (H)",
    terpenes: "2.71",
    thc: "22.9",
    information: "Caryophyllene, limonene, pinene",
  },
  {
    id: 6,
    strain: "Cakez (H)",
    terpenes: "1.47",
    thc: "22.2",
    information: "Caryophyllene, humulene, limonene",
  },
  {
    id: 7,
    strain: "Cookie Pops (H)",
    terpenes: "2.38",
    thc: "20.3",
    information: "Limonene, caryophyllene, linalool",
  },
  {
    id: 8,
    strain: "Garlic Fusion (H)",
    terpenes: "2.82",
    thc: "21.0",
    information: "Caryophyllene, limonene, ocimene",
  },
  {
    id: 9,
    strain: "Lemon Zest (H)",
    terpenes: "1.16",
    thc: "18.62",
    information: "Caryophyllene, pinene, myrcene",
  },
  {
    id: 10,
    strain: "Melon Collie (S)",
    terpenes: "1.61",
    thc: "17.8",
    information: "Pinene, myrcene, caryophyllene",
  },
  {
    id: 11,
    strain: "OreoPopz (H)",
    terpenes: "2.54",
    thc: "21.6",
    information: "Caryophyllene, limonene, linalool",
  },
  {
    id: 12,
    strain: "Melon Collie (S)",
    terpenes: "2.22",
    thc: "25.2",
    information: "Caryophyllene, limonene, linalool",
  },
  {
    id: 13,
    strain: "PK Trophy (I)",
    terpenes: "1.46",
    thc: "22.1",
    information: "Caryophyllene, myrcene, humulene",
  },
  {
    id: 14,
    strain: "Trop Top (H)",
    terpenes: "2.04",
    thc: "22.0",
    information: "Limonene, caryophyllene, ocimene",
  },
  {
    id: 15,
    strain: "Sticky Rice (H)",
    terpenes: "3.14",
    thc: "21.3",
    information: "Limonene, caryophyllene, myrcene",
  },
  {
    id: 16,
    strain: "Space Cello X Zuchi (H)",
    terpenes: "2.94",
    thc: "21.9",
    information: "Caryophyllene, limonene, ocimene",
  },
  {
    id: 17,
    strain: "Sugar Rush (S)",
    terpenes: "2.13",
    thc: "22.4",
    information: "Limonene, caryophyllene, myrcene",
  },
  {
    id: 18,
    strain: "Sweet Tooth (H)",
    terpenes: "3.87",
    thc: "24.3",
    information: "Terpinolene, caryophyllene, myrcene",
  },
  {
    id: 19,
    strain: "Truffle Two Step (H)",
    terpenes: "1.70",
    thc: "22.7",
    information: "Limonene, caryophyllene, myrcene",
  },
];

const AdminSurterra = () => {
  const { dispensaryType: dispensaryId } = useParams();
  const [dispensaryData, setDispensaryData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const dispatch = useDispatch();

  const { dispensaryList: dispensaryItems, loading: loadingList } = useSelector((state) => state.dispensaryList);

  useEffect(() => {
    if (dispensaryItems.length === 0) {
      dispatch(fetchDispensaryList());
    }
  }, [dispensaryItems.length, loadingList]);

  const dispensaryType = dispensaryItems.find((item) => item._id === dispensaryId);

  const [modalSource, setModalSource] = useState({
    isOpen: false,
    isEditing: false,
    initialValues: {},
  });

  // Filter data based on search term
  const filteredData = tableData.filter(
    (item) => item.strain.toLowerCase().includes(searchTerm.toLowerCase()) || item.information.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Calculate pagination
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);

  const navigate = useNavigate();

  useEffect(() => {
    if (loadingList) return;
    if(!loadingList && dispensaryItems.length ===0) return navigate('/adminShop');
    if (!dispensaryItems.some((el) => el._id === dispensaryId)) {
      navigate(`/dispensary/${dispensaryItems[0]?._id}`);
    }
  }, [dispensaryItems.length, loadingList, dispensaryId]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await axiosInstance.get("/dispensary");
        setDispensaryData(response?.data?.dispensaries);
      } catch (error) {
        console.log(error);
        toast.error("An error occurred while fetching data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const currentData = dispensaryData.filter((item) => item.category?._id === dispensaryId);

  // Handle page change
  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  // Handle export to CSV
  const exportToCSV = () => {
    const csvHeader = ["Strain", "Terpenes (%)", "THC (%)", "Information"];
    const csvData = filteredData.map((item) => [item.strain, item.terpenes, item.thc, item.information]);

    const csvContent = [csvHeader.join(","), ...csvData.map((row) => row.join(","))].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "surterra_strains.csv");
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Mock functions for CRUD operations
  const handleAdd = () => {
    setModalSource((prev) => ({ ...prev, isOpen: true, isEditing: false }));
  };

  const handleEdit = (id) => {
    const initialValues = currentData.find((item) => item._id === id);
    setModalSource((prev) => ({ ...prev, isOpen: true, isEditing: true, initialValues }));
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this strain?")) {
      try {
        await axiosInstance.delete(`/dispensary/${id}`);
        setDispensaryData((prev) => prev.filter((item) => item._id !== id));
        toast.success("Record deleted successfully");
      } catch (error) {
        toast.error("An error occurred while deleting data");
      }
    }
  };

  const handleSubmit = async (values) => {
    try {
      setSubmitting(true);
      if (modalSource.isEditing) {
        const response = await axiosInstance.put(`/dispensary/${modalSource.initialValues._id}`, values);

        setDispensaryData((prev) =>
          prev.map((item) => (item._id === response?.data?.updatedDispensary?._id ? response.data.updatedDispensary : item))
        );
        toast.success("Record Updated successfully");
      } else {
        const response = await axiosInstance.post("/dispensary", values);
        setDispensaryData((prev) => [...prev, response.data?.dispensary]);
        toast.success("Record Added successfully");
      }
      setModalSource({ initialValues: {}, isEditing: false, isOpen: false });
    } catch (error) {
      toast.error("An error occurred while submitting data");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div className='p-6'>
        <div className='flex justify-between items-center mb-6'>
          <h1 className='text-2xl font-bold'>{dispensaryType?.name}</h1>
          <div className='flex gap-3'>
            {/* <button
              onClick={exportToCSV}
              className='flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors'
            >
              <Download size={18} />
              <span>Export</span>
            </button> */}
            <button
              onClick={handleAdd}
              className='flex items-center gap-2 px-4 py-2 bg-secondary text-primary rounded-lg hover:bg-secondary/90 transition-colors'
            >
              <Plus size={18} />
              <span>Add {dispensaryType?.name}</span>
            </button>
          </div>
        </div>

        <div className='bg-white rounded-lg shadow-md overflow-hidden'>
          {/* <div className='p-4 border-b'>
            <div className='relative'>
              <input
                type='text'
                placeholder='Search strains or terpenes...'
                className='w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary'
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Search className='absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400' size={18} />
            </div>
          </div> */}

          <div className='overflow-x-auto'>
            <table className='w-full'>
              <thead className='bg-gray-50'>
                <tr>
                  <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>Strain</th>
                  <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>Terpenes</th>
                  <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>THC (%)</th>
                  <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>Information</th>
                  <th className='px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider'>Actions</th>
                </tr>
              </thead>
              <tbody className='divide-y divide-gray-200'>
                {currentData.map((item) => (
                  <tr key={item._id} className='hover:bg-gray-50'>
                    <td className='px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900'>{item.strain}</td>
                    <td className='px-6 py-4 whitespace-nowrap text-sm text-gray-500'>{item.terpenes}</td>
                    <td className='px-6 py-4 whitespace-nowrap text-sm text-gray-500'>{item.thc}</td>
                    <td className='px-6 py-4 text-sm text-gray-500 max-w-xs truncate'>{item.information}</td>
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
                ))}
                {loading && (
                  <td colSpan={4} className='text-center p-5'>
                    <SpinnerMini />
                  </td>
                )}
                {currentData.length === 0 && !loading && (
                  <tr>
                    <td colSpan={5} className='px-6 py-4 text-center text-sm text-gray-500'>
                      No Data found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {/* {totalPages > 1 && (
          <div className="px-6 py-3 flex items-center justify-between border-t">
            <div className="text-sm text-gray-500">
              Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, filteredData.length)} of{" "}
              {filteredData.length} results
            </div>
            <div className="flex gap-1">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="px-3 py-1 rounded border text-sm disabled:opacity-50"
              >
                Previous
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => handlePageChange(page)}
                  className={`px-3 py-1 rounded border text-sm ${
                    currentPage === page ? "bg-secondary text-primary font-medium" : "hover:bg-gray-50"
                  }`}
                >
                  {page}
                </button>
              ))}
              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="px-3 py-1 rounded border text-sm disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </div>
        )} */}
        </div>
      </div>
      {modalSource.isOpen && (
        <Modal
          isOpen={modalSource.isOpen}
          isEditing={modalSource.isEditing}
          onClose={() => setModalSource({ initialValues: {}, isEditing: false, isOpen: false })}
          submitHandler={handleSubmit}
          initialValues={modalSource.initialValues}
          loading={submitting}
        />
      )}
    </>
  );
};

export default AdminSurterra;
