import { configureStore } from "@reduxjs/toolkit";
import CartReducer from "./cartSlice";

export const store = configureStore({
  reducer: {
    cartList: CartReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
