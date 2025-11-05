import { createSlice } from "@reduxjs/toolkit";

import type { Product } from "../../../api/fake-store";
import { createProduct, deleteProduct, fallbackMessages } from "./thunks";
import type { AsyncStatus } from "./types";

type ProductsMutationsState = {
  createStatus: AsyncStatus;
  createError: string | null;
  deleteStatusById: Partial<Record<Product["id"], AsyncStatus>>;
  deleteErrorById: Partial<Record<Product["id"], string>>;
};

const initialState: ProductsMutationsState = {
  createStatus: "idle",
  createError: null,
  deleteStatusById: {},
  deleteErrorById: {},
};

const productsMutations = createSlice({
  name: "products/mutations",
  initialState,
  reducers: {
    resetCreateState(state) {
      state.createStatus = "idle";
      state.createError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createProduct.pending, (state) => {
        state.createStatus = "pending";
        state.createError = null;
      })
      .addCase(createProduct.fulfilled, (state) => {
        state.createStatus = "succeeded";
        state.createError = null;
      })
      .addCase(createProduct.rejected, (state, action) => {
        state.createStatus = "failed";
        state.createError = action.payload ?? action.error.message ?? fallbackMessages.create;
      })
      .addCase(deleteProduct.pending, (state, action) => {
        const productId = action.meta.arg;
        state.deleteStatusById[productId] = "pending";
        delete state.deleteErrorById[productId];
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        const productId = action.payload;
        state.deleteStatusById[productId] = "succeeded";
        delete state.deleteErrorById[productId];
      })
      .addCase(deleteProduct.rejected, (state, action) => {
        const productId = action.meta.arg;
        state.deleteStatusById[productId] = "failed";
        state.deleteErrorById[productId] =
          action.payload ?? action.error.message ?? fallbackMessages.delete;
      });
  },
});

export type { ProductsMutationsState };
export const { resetCreateState } = productsMutations.actions;
export const productsMutationsReducer = productsMutations.reducer;
