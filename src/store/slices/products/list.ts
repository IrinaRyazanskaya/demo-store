import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import { fallbackMessages, fetchProducts } from "./thunks";
import type { AsyncStatus, ProductsFilter } from "./types";

type ProductsListState = {
  status: AsyncStatus;
  error: string | null;
  filter: ProductsFilter;
};

const initialState: ProductsListState = {
  status: "idle",
  error: null,
  filter: "all",
};

const productsList = createSlice({
  name: "products/list",
  initialState,
  reducers: {
    setFilter(state, action: PayloadAction<ProductsFilter>) {
      state.filter = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = "pending";
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state) => {
        state.status = "succeeded";
        state.error = null;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload ?? action.error.message ?? fallbackMessages.fetchList;
      });
  },
});

export type { ProductsListState };
export const { setFilter } = productsList.actions;
export const productsListReducer = productsList.reducer;
