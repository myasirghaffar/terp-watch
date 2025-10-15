import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { persistReducer, persistStore } from "redux-persist";
import { encryptTransform } from "redux-persist-transform-encrypt";
import storage from "redux-persist/lib/storage";
import authReducer from "./authSlice";
import blogReducer from "./blogs/blogSlice";
import cartReducer from "./cartSlice";
import favoriteReducer from "./favoriteSlice";
import tokenMiddleware from "./middleware";
import userAuthReducer from "./userAuthSlice"; 
import categoriesReducer from "./categoriesSlice"; 
import productsReducer from "./productsSlice"; 
import dispensaryListReducer from "./dispensarySlice";
import terpenesListReducer from "./terpenesSlice"; 

const persistConfig = {
  key: "root",
  storage,
  whitelist: ["auth", "favorite","cart","userAuth"], 
  transforms: [
    encryptTransform({
      secretKey: "sddsjkdshkdshjkd",
    }),
  ],
};
const rootReducer = combineReducers({
  auth: authReducer,
  blogs: blogReducer,
   userAuth: userAuthReducer,
  cart: cartReducer,
  favorite: favoriteReducer, 
  categories: categoriesReducer, 
  products: productsReducer, 
  dispensaryList: dispensaryListReducer, 
  terpenesList: terpenesListReducer,
});

export const store = configureStore({
  reducer: persistReducer(persistConfig, rootReducer),
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }).concat(tokenMiddleware),
});

export const persistedStore = persistStore(store);
