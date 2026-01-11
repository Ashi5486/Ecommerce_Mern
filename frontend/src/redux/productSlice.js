import { createSlice } from "@reduxjs/toolkit";


const loadCart = () => {
  const data = localStorage.getItem("cart");
  return data ? JSON.parse(data) : [];
};

const saveCart = (items) => {
  localStorage.setItem("cart", JSON.stringify(items));
};

const initialState = {
  cart: {
    items: loadCart(),
  },
};

const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload;
      const existing = state.cart.items.find((i) => i.id === item.id);

      if (existing) {
        existing.quantity += 1;
      } else {
        state.cart.items.push({ ...item, quantity: 1 });
      }
      saveCart(state.cart.items);
    },

    increaseQty: (state, action) => {
      const item = state.cart.items.find(i => i.id === action.payload);
      if (item) item.quantity += 1;
      saveCart(state.cart.items);
    },

    decreaseQty: (state, action) => {
      const item = state.cart.items.find(i => i.id === action.payload);
      if (item && item.quantity > 1) item.quantity -= 1;
      saveCart(state.cart.items);
    },

    removeFromCart: (state, action) => {
      state.cart.items = state.cart.items.filter(
        (item) => item.id !== action.payload
      );
      saveCart(state.cart.items);
    },
  },
});

export const {
  addToCart,
  increaseQty,
  decreaseQty,
  removeFromCart,
} = productSlice.actions;

export default productSlice.reducer;
