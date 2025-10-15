import { createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";
import axiosInstance from "../axios/axios";

const initialState = {
  terpenesList: [],
  loading: true,
};

const TerpenesListReducer = createSlice({
  name: "terpenesList",
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setTerpenesList: (state, action) => {
      state.terpenesList = action.payload;
    },
    addTerpene: (state, action) => {
      state.terpenesList.push(action.payload);
    },
    updateTerpene: (state, action) => {
      const index = state.terpenesList.findIndex(t => t._id === action.payload._id);
      if (index !== -1) {
        state.terpenesList[index] = action.payload;
      }
    },
    deleteTerpene: (state, action) => {
      state.terpenesList = state.terpenesList.filter(t => t._id !== action.payload);
    },
  },
});

export const { 
  setLoading, 
  setTerpenesList, 
  addTerpene, 
  updateTerpene, 
  deleteTerpene 
} = TerpenesListReducer.actions;

export const fetchTerpenesList = () => {
  return async (dispatch) => {
    dispatch(setLoading(true));
    try {
      const response = await axiosInstance.get("/terpenes");
      console.log("Terpenes API response:", response.data);
      
      // Extract terpenes from the response - API now returns { terpenes: [...], total, page, limit, totalPages }
      const terpenes = response.data.terpenes || [];
      
      console.log("Terpenes found:", terpenes.length);
      dispatch(setTerpenesList(terpenes));
    } catch (error) {
      console.error("Error fetching terpenes:", error);
      toast.error("Failed to fetch terpenes list");
    } finally {
      dispatch(setLoading(false));
    }
  };
};

export const createTerpene = (terpeneData) => {
  return async (dispatch) => {
    try {
      const formData = new FormData();
      formData.append('name', terpeneData.name);
      formData.append('type', terpeneData.type);
      if (terpeneData.link) {
        formData.append('link', terpeneData.link);
      }
      if (terpeneData.image) {
        formData.append('image', terpeneData.image);
      }

      const response = await axiosInstance.post("/terpenes", formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      
      console.log("Create terpene response:", response.data);
      
      // API returns { message: "Terpene created", terpene: {...} }
      if (response.data && response.data.terpene) {
        dispatch(addTerpene(response.data.terpene));
        toast.success(response.data.message || "Terpene added successfully");
      }
      
      return Promise.resolve(response.data); // Return a resolved promise
    } catch (error) {
      console.error("Error creating terpene:", error);
      toast.error(error.response?.data?.message || "Failed to add terpene");
      return Promise.reject(error); // Return a rejected promise
    }
  };
};

export const editTerpene = (terpeneData) => {
  return async (dispatch) => {
    try {
      const formData = new FormData();
      formData.append('name', terpeneData.name);
      formData.append('type', terpeneData.type);
      if (terpeneData.link) {
        formData.append('link', terpeneData.link);
      }
      if (terpeneData.image) {
        formData.append('image', terpeneData.image);
      }

      const response = await axiosInstance.put(`/terpenes/${terpeneData._id}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      
      console.log("Edit terpene response:", response.data);
      
      // API returns { message: "Terpene updated", terpene: {...} }
      if (response.data && response.data.terpene) {
        dispatch(updateTerpene(response.data.terpene));
        toast.success(response.data.message || "Terpene updated successfully");
      }
      
      return Promise.resolve(response.data); // Return a resolved promise
    } catch (error) {
      console.error("Error updating terpene:", error);
      toast.error("Failed to update terpene");
      return Promise.reject(error); // Return a rejected promise
    }
  };
};

export const removeTerpene = (id) => {
  return async (dispatch) => {
    try {
      // Make sure we're using the correct API endpoint
      await axiosInstance.delete(`/terpenes/${id}`);
      dispatch(deleteTerpene(id));
      toast.success("Terpene deleted successfully");
      return Promise.resolve(); // Return a resolved promise
    } catch (error) {
      console.error("Error deleting terpene:", error);
      toast.error("Failed to delete terpene");
      return Promise.reject(error); // Return a rejected promise
    }
  };
};

export default TerpenesListReducer.reducer; 