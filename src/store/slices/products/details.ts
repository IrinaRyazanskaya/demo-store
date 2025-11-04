import { createSlice } from "@reduxjs/toolkit";

import { deleteProduct, fetchProductById, fallbackMessages } from "./thunks";
import type { AsyncStatus, ProductId } from "./types";

type ProductsDetailsState = {
  statusById: Partial<Record<ProductId, AsyncStatus>>;
  errorById: Partial<Record<ProductId, string>>;
};

const initialState: ProductsDetailsState = {
  statusById: {},
  errorById: {},
};

const productsDetails = createSlice({
  name: "products/details",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProductById.pending, (state, action) => {
        const productId = action.meta.arg;
        state.statusById[productId] = "pending";
        delete state.errorById[productId];
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        const productId = action.payload.id;
        state.statusById[productId] = "succeeded";
        delete state.errorById[productId];
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        const productId = action.meta.arg;
        state.statusById[productId] = "failed";
        state.errorById[productId] =
          action.payload ?? action.error.message ?? fallbackMessages.fetchById;
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        const productId = action.payload;
        delete state.statusById[productId];
        delete state.errorById[productId];
      });
  },
});

export type { ProductsDetailsState };
export const productsDetailsReducer = productsDetails.reducer;
