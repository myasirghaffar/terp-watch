import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { toast } from "react-toastify"
import axiosInstance from "../axios/axios"
import { logout as LogoutUser, setUser as setAdminUser, setAdminToken } from "./authSlice"

// Async thunk for user login
export const loginUser = createAsyncThunk("userAuth/loginUser", async ({ data, callback }, { rejectWithValue, dispatch }) => {
  try {
    const response = await axiosInstance.post("/auth/login", data)
    callback(response.data?.user?.role)
    if(response.data?.user?.role==='admin'){
      dispatch(setAdminUser(response.data || {}))
      dispatch(setAdminToken(response.data.token))
    }
    else {
      dispatch(setUser(response.data || {}))
      dispatch(LogoutUser())
    }
    return response.data
  } catch (error) {
    toast.error(error.response?.data?.message || "Login failed")
    return rejectWithValue(error.response?.data || "Login failed")
  } 
})

// Async thunk for user registration
export const registerUser = createAsyncThunk("userAuth/registerUser", async ({ data, callback }, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.post("/auth/register", {...data, role: 'user'})
    toast.success("Registration successful! Please login.")
    callback()
    return response.data
  } catch (error) {
    toast.error(error.response?.data?.message || "Registration failed")
    return rejectWithValue(error.response?.data || "Registration failed")
  }
})

const userAuthSlice = createSlice({
  name: "userAuth",
  initialState: {
    user: null,
    isLoading: false,
    error: null,
    token: null,
  },
  reducers: {
    logout: (state) => {
      state.user = null
      state.token = null
    },
    setUser : (state, action) => {
      state.user = action.payload
    },
    setToken : (state, action) => {
      state.token = action.payload
    }
  },
  extraReducers: (builder) => {
    builder
      // User Login cases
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
      // User Register cases
      .addCase(registerUser.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(registerUser.fulfilled, (state) => {
        state.isLoading = false
        state.user = action.payload
        // We don't set the user here since they need to login after registration
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })
  },
})

export const { logout , setUser, setToken} = userAuthSlice.actions
export default userAuthSlice.reducer
