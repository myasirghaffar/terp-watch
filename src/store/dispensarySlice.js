import { createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";
import axiosInstance from "../axios/axios";

const initialState = {
  dispensaryList: [],
  loading: true,
};

const DispensaryListReducer = createSlice({
  name: "dispensaryList",
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setDispensaryList: (state, action) => {
      state.dispensaryList = action.payload;
    },
    addDispensaryCategory: (state, action) => {
      state.dispensaryList.push(action.payload);
    },
    updateDispensaryCategory: (state, action) => {
      const payloadId = action.payload?.id ?? action.payload?._id;
      const index = state.dispensaryList.findIndex(c => (c.id ?? c._id) === payloadId);
      if (index !== -1) {
        state.dispensaryList[index] = { ...state.dispensaryList[index], ...action.payload };
      }
    },
    deleteDispensaryCategory: (state, action) => {
      state.dispensaryList = state.dispensaryList.filter(c => c._id !== action.payload);
    },
  },
});

export const { 
  setLoading, 
  setDispensaryList, 
  addDispensaryCategory, 
  updateDispensaryCategory, 
  deleteDispensaryCategory 
} = DispensaryListReducer.actions;

export const fetchDispensaryList = () => {
  return async (dispatch) => {
    dispatch(setLoading(true));
    try {
      const response = await axiosInstance.get("/dispensary-categories");
      dispatch(setDispensaryList(response.data?.categories || []));
    } catch (error) {
      toast.error("Failed to fetch dispensary categories");
    } finally {
      dispatch(setLoading(false));
    }
  };
};

export const createDispensaryCategory = (category) => {
  return async (dispatch) => {
    try {
      const response = await axiosInstance.post("/dispensary-categories", category);
      dispatch(addDispensaryCategory(response.data?.category || {}));
      toast.success("Category added successfully");
    } catch (error) {
      toast.error(error.response?.data?.message ||"Failed to add category");
    }
  };
};

export const editDispensaryCategory = (category) => {
  return async (dispatch) => {
    try {
      const id = category.id ?? category._id;
      const body = { name: category.name, url: category.url };
      const response = await axiosInstance.put(`/dispensary-categories/${id}`, body);
      dispatch(updateDispensaryCategory(response.data?.category || { ...category }));
      toast.success("Category updated successfully");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update category");
    }
  };
};

export const removeDispensaryCategory = (id) => {
  return async (dispatch) => {
    try {

      await axiosInstance.delete(`/dispensary-categories/${id}`);
      dispatch(deleteDispensaryCategory(id));
      toast.success("Category deleted successfully");
    } catch (error) {
      toast.error("Failed to delete category");
    }
  };
};

export default DispensaryListReducer.reducer;
