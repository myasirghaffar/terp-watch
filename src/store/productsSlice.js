import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { toast } from "react-toastify";


const initialState = {
  products: [],  
  product: null,
  loading: false
};


export const fetchProducts = createAsyncThunk(
  "products/fetchAllProducts",
  async (token, { rejectWithValue }) => {
    try {
      const response = await fetch(
        "https://twb.workbrink.com/api/products/all", 
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to fetch products");
      }

      const data = await response.json();
      return data?.products || data?.data?.products || []; 
    } catch (error) {
      return rejectWithValue(error.message || "Failed to fetch products");
    }
  }
);

export const fetchProductDetails = createAsyncThunk(
  "products/fetchProductDetails",
  async ({ productId, token }, { rejectWithValue }) => {
    try {
      const response = await fetch(
        `https://twb.workbrink.com/api/products/${productId}`,
        {
          method: "GET"
        }
      );
      console.log("Response Status:", response.status);

      if (!response.ok) {
        const errorData = await response.json();
        console.error("API Error:", errorData); 
        throw new Error(errorData.message || "Failed to fetch product details");
      }

      const data = await response.json();
    
      return data?.product || data || null;
    } catch (error) {
      console.error("Error during API call:", error);
      return rejectWithValue(error.message || "Failed to fetch product details");
    }
  }
);




const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setProducts: (state, action) => {
      state.products = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        toast.error(action.payload || "Failed to fetch products");
      })
      .addCase(fetchProductDetails.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProductDetails.fulfilled, (state, action) => {
        console.log('Fetched Product:', action.payload);  
        state.loading = false;
        state.product = action.payload;  
      })
      .addCase(fetchProductDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default productSlice.reducer;

export const { setProducts } = productSlice.actions;