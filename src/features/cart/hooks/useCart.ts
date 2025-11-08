"use client";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/store/store";
import { deleteProduct, addCart, CartItem } from "@/store/cartSlice";

/**
 * @fileoverview Custom React hook for managing cart state using Redux.
 * 
 * @module useCart
 * 
 * @description
 * This hook provides a set of utilities to interact with the shopping cart state
 * stored in Redux. It allows components to access the current cart items, calculate
 * total price and total quantity, and dispatch actions to add or remove items.
 *
 * @returns {object} An object containing:
 * - `items`: The list of products currently in the cart.
 * - `totalPrice`: The computed total price of all items in the cart.
 * - `totalItems`: The total quantity of all products in the cart.
 * - `removeItem`: A function to remove an item from the cart by its `id`.
 * - `addItem`: A function to add a new product to the cart.
**/
export function useCart() {
  const items = useSelector((state: RootState) => state.cartList.items);
  const dispatch = useDispatch();
  

  const totalPrice = items.reduce(
    (acc, item) => acc + Number(item.product.price) * item.quantity,
    0
  );

  const totalItems = items.length

  const removeItem = (id: number) => dispatch(deleteProduct(id));
  const addItem = (product: CartItem) => dispatch(addCart(product));

  return { items, totalPrice, totalItems, removeItem, addItem };
}
