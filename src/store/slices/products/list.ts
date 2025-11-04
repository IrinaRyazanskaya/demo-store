import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import { fallbackMessages, fetchProducts } from "./thunks";
import type { AsyncStatus, ProductsCategoryFilter, ProductsFilter } from "./types";

type ProductsListState = {
  status: AsyncStatus;
  error: string | null;
  filter: ProductsFilter;
  searchQuery: string;
  category: ProductsCategoryFilter;
};

const initialState: ProductsListState = {
  status: "idle",
  error: null,
  filter: "all",
  searchQuery: "",
  category: "all",
};

const productsList = createSlice({
  name: "products/list",
  initialState,
  reducers: {
    setFilter(state, action: PayloadAction<ProductsFilter>) {
      state.filter = action.payload;
    },
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
    },
    setCategoryFilter(state, action: PayloadAction<ProductsCategoryFilter>) {
      state.category = action.payload;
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
export const { setFilter, setSearchQuery, setCategoryFilter } = productsList.actions;
export const productsListReducer = productsList.reducer;
