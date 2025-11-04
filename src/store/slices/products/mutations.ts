import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import {
  createProduct,
  deleteProduct,
  fallbackMessages,
  updateProduct,
} from "./thunks";
import type { AsyncStatus, ProductId } from "./types";

type ProductsMutationsState = {
  createStatus: AsyncStatus;
  createError: string | null;
  updateStatusById: Partial<Record<ProductId, AsyncStatus>>;
  updateErrorById: Partial<Record<ProductId, string>>;
  deleteStatusById: Partial<Record<ProductId, AsyncStatus>>;
  deleteErrorById: Partial<Record<ProductId, string>>;
};

const initialState: ProductsMutationsState = {
  createStatus: "idle",
  createError: null,
  updateStatusById: {},
  updateErrorById: {},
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
    resetProductMutations(state, action: PayloadAction<ProductId>) {
      const productId = action.payload;
      delete state.updateStatusById[productId];
      delete state.updateErrorById[productId];
      delete state.deleteStatusById[productId];
      delete state.deleteErrorById[productId];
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
      .addCase(updateProduct.pending, (state, action) => {
        const productId = action.meta.arg.id;
        state.updateStatusById[productId] = "pending";
        delete state.updateErrorById[productId];
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        const productId = action.payload.id;
        state.updateStatusById[productId] = "succeeded";
        delete state.updateErrorById[productId];
      })
      .addCase(updateProduct.rejected, (state, action) => {
        const productId = action.meta.arg.id;
        state.updateStatusById[productId] = "failed";
        state.updateErrorById[productId] =
          action.payload ?? action.error.message ?? fallbackMessages.update;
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
        delete state.updateStatusById[productId];
        delete state.updateErrorById[productId];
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
export const { resetCreateState, resetProductMutations } = productsMutations.actions;
export const productsMutationsReducer = productsMutations.reducer;
