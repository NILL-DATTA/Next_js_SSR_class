"use client";

import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../slice/cartSlice";

import storage from "redux-persist/lib/storage";
import { persistReducer, persistStore } from "redux-persist";

import {
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";

const cartPersistConfig = {
  key: "cart",
  storage,
};

const persistedCartReducer = persistReducer(cartPersistConfig, cartReducer);

export const store = configureStore({
  reducer: {
    cart: persistedCartReducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);

// cartReducer
//    ↓
// persistReducer wrapper
//    ↓
// Redux Store + LocalStorage sync

// FLUSH	pending data sync
// REHYDRATE	localStorage → Redux load
// PAUSE	persistence pause
// PERSIST	start persistence
// PURGE	clear storage
// REGISTER	reducer register

// Redux Persist
//    ↓
// internal actions dispatch
//    ↓
// Redux Toolkit warning
//    ↓
// middleware ignore
//    ↓
// error gone
