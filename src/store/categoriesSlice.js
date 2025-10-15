import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../axios/axios";
import { toast } from "react-toastify";

// Async thunk to fetch categories
export const fetchCategories = createAsyncThunk("categories/fetchCategories", async (_, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.get("/category/all");
    return response.data?.data?.categories;
  } catch (error) {
    return rejectWithValue(error.response?.data || "Failed to fetch categories");
  }
});

export const createProductCategory = (category) => {
  return async (dispatch) => {
    try {
      const response = await axiosInstance.post("/category/create", category);
      dispatch(addProductCategory(response.data?.category || {}));
      toast.success("Category added successfully");
    } catch (error) {
      toast.error(error.response?.data?.message ||"Failed to add category");
    }
  };
};

export const editProductCategory = (category) => {
  return async (dispatch) => {
    try {
      const response = await axiosInstance.put(`/category/${category.id}`, category);
      dispatch(updateProductCategory(response.data));
      toast.success("Category updated successfully");
    } catch (error) {
      toast.error("Failed to update category");
    }
  };
};

export const removeProdcutCategory = (id) => {
  return async (dispatch) => {
    try {
      await axiosInstance.delete(`/category/${id}`);
      dispatch(deleteProductCategory(id));
      toast.success("Category deleted successfully");
    } catch (error) {
      toast.error("Failed to delete category");
    }
  };
};

const categoriesSlice = createSlice({
  name: "categories",
  initialState: {
    categories: [],
    loading: true,
    error: null,
  },
  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    addProductCategory: (state, action) => {
      state.categories.push(action.payload);
    },
    updateProductCategory: (state, action) => {
      const index = state.categories.findIndex((c) => c.id === action.payload.id);
      if (index !== -1) {
        state.categories[index] = action.payload;
      }
    },
    deleteProductCategory: (state, action) => {
      state.categories = state.categories.filter((c) => c._id !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.categories = action.payload;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default categoriesSlice.reducer;

export const { addProductCategory, updateProductCategory, deleteProductCategory } = categoriesSlice.actions;
