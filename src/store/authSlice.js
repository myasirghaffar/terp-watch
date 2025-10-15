import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { toast } from "react-toastify"
import axiosInstance from "../axios/axios"
import { logout as logoutAdmin, setUser as setNonAdminUser, setToken } from "./userAuthSlice"

// Async thunk for login
export const loginUser = createAsyncThunk("auth/loginUser", async ({ data, callback }, { rejectWithValue, dispatch}) => {
  try {
    const response = await axiosInstance.post("/auth/login", data)
    dispatch(logoutAdmin())
    if(response.data?.user?.role==='user') {
      dispatch(setNonAdminUser(response.data || {}))
      dispatch(setToken(response.data.token))
    }
       else dispatch(setUser(response.data || {}))
    callback(response.data?.user?.role)

    return response.data
  } catch (error) {
    toast.error(error.response?.data?.message || "Login failed")
    return rejectWithValue(error.response?.data || "Login failed")
  }
})

// Async thunk for registration
export const registerUser = createAsyncThunk("auth/registerUser", async ({ data, callback }, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.post("/auth/register", data)
    toast.success("Registration successful! Please login.")
    callback()
    return response.data
  } catch (error) {
    toast.error(error.response?.data?.message || "Registration failed")
    return rejectWithValue(error.response?.data || "Registration failed")
  }
})

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    isLoading: false,
    error: null,
    token: null,
  },
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload
    },
    logout: (state) => {
      state.user = null
      state.token = null
    },
    setAdminToken : (state, action) => {
      state.token = action.payload
    }
  },
  extraReducers: (builder) => {
    builder
      // Login cases
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false
        state.user = action.payload
        state.token = action.payload.token // Assuming the token is in the response
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })
      // Register cases
      .addCase(registerUser.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(registerUser.fulfilled, (state) => {
        state.isLoading = false
        // We don't set the user here since they need to login after registration
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })
  },
})

export const { logout, setUser, setAdminToken } = authSlice.actions
export default authSlice.reducer

