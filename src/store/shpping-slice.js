import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  products: [],
  categories: [],
  currentProduct: false,
};

const shoppingSlice = createSlice({
  name: "shopping",

  initialState,

  reducers: {
    landingProducts(state, action) {
      const data = action.payload || {};

      state.products = Array.isArray(data.products)
        ? data.products
        : [];

      state.categories = Array.isArray(data.categories)
        ? data.categories
        : [];
    },

    productDetails(state, action) {
      state.currentProduct = action.payload || false;
    },
  },
});

export const {
  landingProducts,
  productDetails,
} = shoppingSlice.actions;

export default shoppingSlice.reducer;
