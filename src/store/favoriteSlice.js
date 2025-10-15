import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { toast } from "react-toastify";

const initialState = {
  favoriteItems: [],  
  loading: false,  
  error: null,        
};

export const addToWishlist = createAsyncThunk(
  "wishlist/addToWishlist",
  async (product, { rejectWithValue, getState }) => {
    try {
     
      const token = getState().userAuth.token || localStorage.getItem("token");

      if (!product || !product._id) {
        throw new Error("Invalid product data. Product ID is missing.");
      }

      const response = await fetch(
        `https://twb.workbrink.com/api/wishlist/add/${product._id}`, // <-- Adding product._id in URL
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          }
        });

      const responseData = await response.json();

      if (!response.ok) {
        console.log("Error Data:", responseData);
        throw new Error(responseData.message || "Failed to add item to wishlist");
      }

      return product;
    } catch (error) {
      console.error("Error adding to wishlist:", error);
      return rejectWithValue(error.message || "Failed to add item to wishlist");
    }
  }
);

export const removeFromWishlist = createAsyncThunk(
  "wishlist/removeFromWishlist",
  async (productId, { rejectWithValue, getState }) => {
    try {
  
      const token = getState().userAuth.token;

      const response = await fetch(
        `https://twb.workbrink.com/api/wishlist/delete/${productId}`, 
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`, 
          },
        }
      );

      const responseData = await response.json(); 

      if (!response.ok) {
        throw new Error(responseData.message || "Failed to remove item from wishlist");
      }

      return productId; 
    } catch (error) {
      return rejectWithValue(error.message || "Failed to remove item from wishlist");
    }
  }
);

const favoriteSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    setLoading(state, action) {
      state.loading = action.payload;
    },
    setError(state, action) {
      state.error = action.payload;
    },
    setFavoriteItems(state, action) {
      state.favoriteItems = action.payload;
    }
  },
  extraReducers: (builder) => {
    // Add item to wishlist
    builder
      .addCase(addToWishlist.pending, (state) => {
        state.loading = true;
      })
      .addCase(addToWishlist.fulfilled, (state, action) => {
        state.loading = false;
        state.favoriteItems.push(action.payload); 
        toast.success("Item added to wishlist!");
      })
      .addCase(addToWishlist.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        toast.error(action.payload || "Failed to add item to wishlist");
      });

    builder
      .addCase(removeFromWishlist.pending, (state) => {
        state.loading = true;
      })
      .addCase(removeFromWishlist.fulfilled, (state, action) => {
        state.loading = false;
        state.favoriteItems = state.favoriteItems.filter(
          (item) => item._id !== action.payload 
        );
        toast.success("Item removed from wishlist!");
      })
      .addCase(removeFromWishlist.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        toast.error(action.payload || "Failed to remove item from wishlist");
      });
  },
});

export const getWishlist = () => {
  return async (dispatch, getState) => {
    dispatch(setLoading(true));
    try {
      const token = getState().userAuth.token;
      
      const response = await fetch("https://twb.workbrink.com/api/wishlist", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
  
      if (!response.ok) {
        throw new Error(`Error ${response.status}: Failed to fetch wishlist`);
      }
      const data = await response.json();
      
      dispatch(setFavoriteItems(data.products?.filter(el=>el._id) || []))
    } catch (err) {
      setError(err.message);
    } finally {
      dispatch(setLoading(false));
    }
  };
};

export default favoriteSlice.reducer;

export const { setFavoriteItems, setLoading, setError } = favoriteSlice.actions;