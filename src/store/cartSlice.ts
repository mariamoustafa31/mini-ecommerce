import { Product } from "@/types/Products";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  deletedItems: Product[];
}

const initialState: CartState = {
  items:
    typeof window !== "undefined" && localStorage.getItem("cartList")
      ? JSON.parse(localStorage.getItem("cartList") as string)
      : [],
  deletedItems:
    typeof window !== "undefined" && localStorage.getItem("deletedProducts")
      ? JSON.parse(localStorage.getItem("deletedProducts") as string)
      : [],
};

export const cartSlice = createSlice({
  name: "cartList",
  initialState,
  reducers: {
    addCart: (state, action: PayloadAction<CartItem>) => {
      const existingItem = state.items.find(
        (item) => item.product.id === action.payload.product.id
      );

      if (existingItem) {
        existingItem.quantity += action.payload.quantity;
      } else {
        state.items.push({
          product: action.payload.product,
          quantity: action.payload.quantity || 1,
        });
      }

      localStorage.setItem("cartList", JSON.stringify(state.items));
    },

    updateQuantity: (
  state,
  action: PayloadAction<{ id: number; quantity: number }>
) => {
  const { id, quantity } = action.payload;
  const item = state.items.find((item) => item.product.id === id);

  if (item) {
    item.quantity = quantity;
    localStorage.setItem("cartList", JSON.stringify(state.items));
  }
},


    deleteProduct: (state, action: PayloadAction<number>) => {
      const existingItem = state.items.find(
        (item) => item.product.id === action.payload
      );

      if (!existingItem) return;

      if (existingItem.quantity > 1) {
        existingItem.quantity -= 1;
      } else {
        // remove from cart
        state.items = state.items.filter(
          (item) => item.product.id !== action.payload
        );

        // save to deleted list
        state.deletedItems.push(existingItem.product);
        localStorage.setItem(
          "deletedProducts",
          JSON.stringify(state.deletedItems)
        );
      }

      localStorage.setItem("cartList", JSON.stringify(state.items));
    },

    clearDeletedProducts: (state) => {
      state.deletedItems = [];
      localStorage.removeItem("deletedProducts");
    },
  },
});

export const { addCart, deleteProduct, clearDeletedProducts, updateQuantity } =
  cartSlice.actions;
export default cartSlice.reducer;
