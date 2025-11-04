import { createSlice } from "@reduxjs/toolkit";

import type { Product } from "../../../api/fake-store";
import type { ProductId } from "./types";
import {
  createProduct,
  deleteProduct,
  fetchProductById,
  fetchProducts,
  updateProduct,
} from "./thunks";

type ProductsEntitiesState = {
  byId: Record<ProductId, Product>;
  allIds: ProductId[];
};

const initialState: ProductsEntitiesState = {
  byId: {},
  allIds: [],
};

function setMany(state: ProductsEntitiesState, products: Product[]) {
  state.byId = {};
  state.allIds = [];
  products.forEach((product) => {
    state.byId[product.id] = product;
    state.allIds.push(product.id);
  });
}

function upsertOne(state: ProductsEntitiesState, product: Product) {
  const exists = Boolean(state.byId[product.id]);
  state.byId[product.id] = product;
  if (!exists) {
    state.allIds.push(product.id);
  }
}

function removeOne(state: ProductsEntitiesState, id: ProductId) {
  delete state.byId[id];
  state.allIds = state.allIds.filter((productId) => productId !== id);
}

const productsEntities = createSlice({
  name: "products/entities",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.fulfilled, (state, action) => {
        setMany(state, action.payload);
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        upsertOne(state, action.payload);
      })
      .addCase(createProduct.fulfilled, (state, action) => {
        upsertOne(state, action.payload);
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        upsertOne(state, action.payload);
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        removeOne(state, action.payload);
      });
  },
});

export type { ProductsEntitiesState };
export const productsEntitiesReducer = productsEntities.reducer;
