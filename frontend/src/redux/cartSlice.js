import { createSlice } from '@reduxjs/toolkit';

const initialState = JSON.parse(localStorage.getItem('cart')) || { items: [], totalQuantity: 0, totalAmount: 0 };

const recalc = (state) => {
  state.totalQuantity = state.items.reduce((a, i) => a + i.quantity, 0);
  state.totalAmount = state.items.reduce((a, i) => a + i.quantity * Number(i.price), 0);
  localStorage.setItem('cart', JSON.stringify(state));
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, { payload }) => {
      const found = state.items.find((i) => i.id === payload.id);
      if (found) found.quantity += 1; else state.items.push({ ...payload, quantity: 1 });
      recalc(state);
    },
    removeFromCart: (state, { payload }) => { state.items = state.items.filter((i) => i.id !== payload); recalc(state); },
    increaseQuantity: (state, { payload }) => { const f = state.items.find((i) => i.id === payload); if (f) f.quantity += 1; recalc(state); },
    decreaseQuantity: (state, { payload }) => { const f = state.items.find((i) => i.id === payload); if (f && f.quantity > 1) f.quantity -= 1; else state.items = state.items.filter((i) => i.id !== payload); recalc(state); },
    clearCart: (state) => { state.items = []; recalc(state); },
  },
});

export const { addToCart, removeFromCart, increaseQuantity, decreaseQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
