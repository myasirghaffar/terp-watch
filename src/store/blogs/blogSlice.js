import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../axios/axios";
import { toast } from "react-toastify";

// Fetch all blogs
export const fetchBlogs = createAsyncThunk("blogs/fetchBlogs", async (_, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.get("blogs");
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message ?? error.message ?? "An unknown error occurred");
  }
});

// Fetch a single blog by ID
export const fetchBlogById = createAsyncThunk("blogs/fetchBlogById", async (id, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.get(`blogs/${id}`);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message ?? error.message ?? "An unknown error occurred");
  }
});

// Create a new blog post
export const createBlogPost = createAsyncThunk("blogs/createBlogPost", async (blogData, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.post("blogs", blogData);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message ?? error.message ?? "An unknown error occurred");
  }
});

// Fetch all comments for a blog post
export const fetchComments = createAsyncThunk("blogs/fetchComments", async (blogId, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.get(`blogs/${blogId}/comments`);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message ?? error.message ?? "Failed to fetch comments");
  }
});

// Post a comment on a blog post
export const postComment = createAsyncThunk("blogs/postComment", async ({ blogId, commentData, callback, token }, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.post(`comments/${blogId}`, commentData, {
      headers: {
        Authorization: `Bearer ${token}`,
      }
    });
    callback()
    return response.data;
  } catch (error) {
    console.log('errorerror', error);
    toast.error(error.response?.data?.message || 'error while post comment')
    return rejectWithValue(error.response?.data?.message ?? error.message ?? "Failed to post comment");
  }
});

// Post a newsletter subscriber
export const postNewsletterSubscriber = createAsyncThunk("blogs/postNewsletterSubscriber", async (email, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.post("newsletter/subscribe", { email });
    toast.success('Newsletter Subscribed!')
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message ?? error.message ?? "Failed to subscribe to newsletter");
  }
});

const blogSlice = createSlice({
  name: "blogs",
  initialState: {
    blogs: [],
    blogDetail: null,
    comments: [],
    subscribers: [],
    currentPage: 1,
    loading: false,
    error: null,
  },
  reducers: {
    setPage: (state, action) => {
      state.currentPage = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Blogs
      .addCase(fetchBlogs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBlogs.fulfilled, (state, action) => {
        state.blogs = action.payload ?? [];
        state.loading = false;
      })
      .addCase(fetchBlogs.rejected, (state, action) => {
        state.error = action.payload ?? "Failed to fetch blogs";
        state.loading = false;
      })

      // Fetch Blog By ID
      .addCase(fetchBlogById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBlogById.fulfilled, (state, action) => {
        state.blogDetail = action.payload ?? null;
        state.loading = false;
      })
      .addCase(fetchBlogById.rejected, (state, action) => {
        state.error = action.payload ?? "Failed to fetch blog details";
        state.loading = false;
      })

      // Create Blog Post
      .addCase(createBlogPost.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createBlogPost.fulfilled, (state, action) => {
        state.blogs.push(action.payload);
        state.loading = false;
      })
      .addCase(createBlogPost.rejected, (state, action) => {
        state.error = action.payload ?? "Failed to create blog post";
        state.loading = false;
      })

      // Fetch Comments
      .addCase(fetchComments.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchComments.fulfilled, (state, action) => {
        state.comments = action.payload ?? [];
        state.loading = false;
      })
      .addCase(fetchComments.rejected, (state, action) => {
        state.error = action.payload ?? "Failed to fetch comments";
        state.loading = false;
      })

      // Post Comment
      .addCase(postComment.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(postComment.fulfilled, (state, action) => {
        state.comments.push(action.payload);
        state.loading = false;
      })
      .addCase(postComment.rejected, (state, action) => {
        state.error = action.payload ?? "Failed to post comment";
        state.loading = false;
      })

      // Post Newsletter Subscriber
      .addCase(postNewsletterSubscriber.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(postNewsletterSubscriber.fulfilled, (state, action) => {
        state.subscribers.push(action.payload);
        state.loading = false;
      })
      .addCase(postNewsletterSubscriber.rejected, (state, action) => {
        state.error = action.payload ?? "Failed to subscribe to newsletter";
        state.loading = false;
      });
  },
});

export const { setPage } = blogSlice.actions;
export default blogSlice.reducer;
