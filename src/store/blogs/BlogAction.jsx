// import { createAsyncThunk } from "@reduxjs/toolkit";
// import { toast } from "react-toastify";
// import { get } from "../../axios/axios";

// // Fetch blogs dynamically based on category & sorting
// export const fetchBlogs = createAsyncThunk(
//   "blogs/fetchBlogs",
//   async (
//     { category = "Linalool", sortBy = "popular" },
//     { rejectWithValue }
//   ) => {
//     try {
//       const response = await get(
//         `/blogs/?sortBy=${sortBy}&category=${category}`
//       );
//       return response; // Returning fetched blog data
//     } catch (error) {
//       console.error({ error });
//       toast.error("Error fetching blogs");
//       return rejectWithValue(error.response?.data || "Failed to load blogs");
//     }
//   }
// );
