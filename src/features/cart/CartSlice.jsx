import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: {},
  totalQuantity: 0,
  totalPrice: 0,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem(state, action) {
      const item = action.payload;
      if (!state.items[item.id]) {
        state.items[item.id] = { ...item, quantity: 1 };
        state.totalQuantity++;
        state.totalPrice += item.price;
      }
    },
    increase(state, action) {
      const item = state.items[action.payload];
      item.quantity++;
      state.totalQuantity++;
      state.totalPrice += item.price;
    },
    decrease(state, action) {
      const item = state.items[action.payload];
      if (item.quantity <= 1) return;
      item.quantity--;
      state.totalQuantity--;
      state.totalPrice -= item.price;
    },
    remove(state, action) {
      const item = state.items[action.payload];
      state.totalQuantity -= item.quantity;
      state.totalPrice -= item.quantity * item.price;
      delete state.items[action.payload];
    },
  },
});

export const { addItem, increase, decrease, remove } = cartSlice.actions;
export default cartSlice.reducer;
