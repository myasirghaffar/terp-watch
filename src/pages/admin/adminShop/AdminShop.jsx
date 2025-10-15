"use client";

import { PlusCircle } from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import AdminProductCard from "./AdminProductCard";
import { fetchCategories } from "../../../store/categoriesSlice";
import { fetchProducts, setProducts } from "../../../store/productsSlice";

const AdminShop = () => {
  const navigate = useNavigate();
  const [deletingProductId, setDeletingProductId] = useState(null);
  const user = useSelector((state) => state.auth);
  const dispatch = useDispatch()

  const {products: allProducts, loading: isSubmitting} = useSelector(state=>state.products)

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  // Handle Edit Product
  const handleEditProduct = (id) => {
    navigate(`/adminshop/edit/${id}`);
  };

  // Handle View Product
  const handleViewProduct = (id) => {
    navigate(`/adminshop/view/${id}`);
  };

  // Handle Delete Product
  const handleDeleteConfirmation = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) {
      return;
    }

    try {
      setDeletingProductId(id);
      const token = user?.token || localStorage.getItem("token");

      const response = await fetch(
        `https://twb.workbrink.com/api/products/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to delete product");
      }

      toast.success("Product deleted successfully");

      dispatch(setProducts(allProducts.filter((product) => product._id !== id)));
    } catch (error) {
      console.error("Error deleting product:", error);
      toast.error(error.message || "Failed to delete product");
    } finally {
      setDeletingProductId(null);
    }
  };

  // Fetch Products from API
  // const handleFetch = async () => {
  //   try {
  //     setIsSubmitting(true);
  //     const token = user?.token || localStorage.getItem("token");

  //     const response = await fetch(
  //       "https://twb.workbrink.com/api/products/all",
  //       {
  //         method: "GET",
  //         headers: {
  //           Authorization: `Bearer ${token}`,
  //           "Content-Type": "application/json",
  //         },
  //       }
  //     );

  //     if (!response.ok) {
  //       const errorData = await response.json();
  //       throw new Error(errorData.message || "Failed to fetch products");
  //     }

  //     const data = await response.json();
  //     console.log("API Response:", data); // Debugging Step

  //     // Check if the correct product key exists
  //     const products = data?.products || data?.data?.products || [];
  //     setAllProducts(products);
  //   } catch (error) {
  //     console.error("Fetch error:", error);
  //     toast.error(error.message || "Failed to fetch products");
  //   } finally {
  //     setIsSubmitting(false);
  //   }
  // };

  useEffect(() => {
    const token = user?.token || localStorage.getItem("token");
    if (token) dispatch(fetchProducts(token))
  }, [user?.token]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">Products</h1>
        <button
          onClick={() => navigate("/adminshop/create")}
          className="flex items-center gap-2 px-4 py-2 bg-secondary hover:bg-secondary-light text-gray-800 rounded-lg hover:bg-opacity-90 transition-colors"
        >
          <PlusCircle size={18} />
          <span>Add Product</span>
        </button>
      </div>

      {isSubmitting ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-secondary"></div>
        </div>
      ) : allProducts.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <p className="text-gray-500 mb-4">No products found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allProducts.map((product) => (
            <AdminProductCard
              key={product._id}
              product={product}
              onEdit={handleEditProduct}
              onDelete={handleDeleteConfirmation}
              onView={handleViewProduct}
              isDeleting={deletingProductId === product._id}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminShop;
