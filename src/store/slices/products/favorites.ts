import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import { deleteProduct, fetchProducts } from "./thunks";
import type { ProductId } from "./types";

type ProductsFavoritesState = {
  likedIds: Record<ProductId, true>;
};

const initialState: ProductsFavoritesState = {
  likedIds: {},
};

const productsFavorites = createSlice({
  name: "products/favorites",
  initialState,
  reducers: {
    toggleLike(state, action: PayloadAction<ProductId>) {
      const productId = action.payload;
      if (state.likedIds[productId]) {
        delete state.likedIds[productId];
      } else {
        state.likedIds[productId] = true;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.fulfilled, (state, action) => {
        const availableIds = new Set(action.payload.map((product) => product.id));
        Object.keys(state.likedIds).forEach((key) => {
          const id = Number(key) as ProductId;
          if (!availableIds.has(id)) {
            delete state.likedIds[id];
          }
        });
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        delete state.likedIds[action.payload];
      });
  },
});

export type { ProductsFavoritesState };
export const { toggleLike } = productsFavorites.actions;
export const productsFavoritesReducer = productsFavorites.reducer;
