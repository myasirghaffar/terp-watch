import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    cartItems: [], 
    cartCount: 0,  
  },
  reducers: {
    addToCart: (state, action) => {
      const existingProduct = state.cartItems.find(
        (item) => item.id === action.payload.id
      );
      if (existingProduct) {
        existingProduct.quantity += 1; 
        
      } else {
        state.cartItems.push({ ...action.payload, quantity: 1 }); 
      }

      
      state.cartCount = state.cartItems.reduce(
        (total, item) => total + item.quantity,
        0
      );
    },

    
    removeFromCart: (state, action) => {
      
      const updatedCartItems = state.cartItems.filter(
        (item) => item.id !== action.payload.id
      );
      state.cartItems = updatedCartItems;

      
      state.cartCount = updatedCartItems.reduce(
        (total, item) => total + item.quantity,
        0
      );
    },

    
    incrementQuantity: (state, action) => {
      const existingProduct = state.cartItems.find(
        (item) => item.id === action.payload.id
      );

      if (existingProduct) {
        existingProduct.quantity += 1; 
      }

      
      state.cartCount = state.cartItems.reduce(
        (total, item) => total + item.quantity,
        0
      );
    },
    decrementQuantity: (state, action) => {
      console.log("Decrementing item with ID:", action.payload.id);  // Log the ID to ensure the action is dispatched
    
      const existingProduct = state.cartItems.find(
        (item) => item.id === action.payload.id
      );
    
      if (existingProduct && existingProduct.quantity > 1) {
        existingProduct.quantity -= 1; 
      }
    
      state.cartCount = state.cartItems.reduce(
        (total, item) => total + item.quantity,
        0
      );
      console.log("Updated cart items:", state.cartItems); // Log the updated cart state
    },
    setCartItems: (state, action) => {
      state.cartItems = action.payload;
      state.cartCount = action.payload.reduce(
        (total, item) => total + item.quantity,
        0
      );
    }
    
  },
});


export const { addToCart, removeFromCart, incrementQuantity, decrementQuantity, setCartItems } = cartSlice.actions;


export default cartSlice.reducer;
