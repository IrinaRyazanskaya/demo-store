import { combineReducers, createSelector } from "@reduxjs/toolkit";

import type { RootState } from "../..";
import type { Product } from "../../../api/fake-store";
import { productsEntitiesReducer } from "./entities";
import type { ProductsEntitiesState } from "./entities";
import { productsFavoritesReducer, toggleLike } from "./favorites";
import { productsListReducer, setFilter } from "./list";
import { productsMutationsReducer, resetCreateState, resetProductMutations } from "./mutations";
import {
  createProduct,
  deleteProduct,
  fetchProductById,
  fetchProducts,
  updateProduct,
} from "./thunks";
import type { ProductsFilter, ProductId } from "./types";
import { productsDetailsReducer } from "./details";

const productsReducer = combineReducers({
  entities: productsEntitiesReducer,
  list: productsListReducer,
  favorites: productsFavoritesReducer,
  details: productsDetailsReducer,
  mutations: productsMutationsReducer,
});

type ProductsFeatureState = ReturnType<typeof productsReducer>;

const selectProductsState = (state: RootState) => state.products;

const selectProductsEntitiesState = createSelector(
  selectProductsState,
  (state) => state.entities as ProductsEntitiesState,
);
const selectProductsListState = createSelector(selectProductsState, (state) => state.list);
const selectProductsFavoritesState = createSelector(selectProductsState, (state) => state.favorites);
const selectProductsDetailsState = createSelector(selectProductsState, (state) => state.details);
const selectProductsMutationsState = createSelector(selectProductsState, (state) => state.mutations);

const selectAllProducts = createSelector(selectProductsEntitiesState, (state) => {
  return state.allIds
    .map((id) => state.byId[id])
    .filter((product): product is Product => Boolean(product));
});

const selectProductEntities = createSelector(selectProductsEntitiesState, (state) => state.byId);

const selectProductIds = createSelector(selectProductsEntitiesState, (state) => state.allIds);

const selectProductById = createSelector(
  [
    selectProductsEntitiesState,
    (_: RootState, productId: ProductId) => productId,
  ],
  (state, productId) => state.byId[productId],
);

const selectFilter = createSelector(selectProductsListState, (state) => state.filter);
const selectListStatus = createSelector(selectProductsListState, (state) => state.status);
const selectListError = createSelector(selectProductsListState, (state) => state.error);

const selectLikedIds = createSelector(selectProductsFavoritesState, (state) => state.likedIds);
const selectFavoriteProducts = createSelector([selectAllProducts, selectLikedIds], (products, likes) => {
  return products.filter((product) => Boolean(likes[product.id]));
});

const selectVisibleProducts = createSelector(
  [selectFilter, selectAllProducts, selectFavoriteProducts],
  (filter, allProducts, favoriteProducts) => {
    return filter === "favorites" ? favoriteProducts : allProducts;
  },
);

const selectCreateStatus = createSelector(
  selectProductsMutationsState,
  (state) => state.createStatus,
);
const selectCreateError = createSelector(selectProductsMutationsState, (state) => state.createError);

const selectProductUpdateStatus = createSelector(
  [
    selectProductsMutationsState,
    (_: RootState, productId: ProductId) => productId,
  ],
  (state, productId) => state.updateStatusById[productId] ?? "idle",
);

const selectProductUpdateError = createSelector(
  [
    selectProductsMutationsState,
    (_: RootState, productId: ProductId) => productId,
  ],
  (state, productId) => state.updateErrorById[productId] ?? null,
);

const selectProductDeleteStatus = createSelector(
  [
    selectProductsMutationsState,
    (_: RootState, productId: ProductId) => productId,
  ],
  (state, productId) => state.deleteStatusById[productId] ?? "idle",
);

const selectProductDeleteError = createSelector(
  [
    selectProductsMutationsState,
    (_: RootState, productId: ProductId) => productId,
  ],
  (state, productId) => state.deleteErrorById[productId] ?? null,
);

const selectProductDetailsStatus = createSelector(
  [
    selectProductsDetailsState,
    (_: RootState, productId: ProductId) => productId,
  ],
  (state, productId) => state.statusById[productId] ?? "idle",
);

const selectProductDetailsError = createSelector(
  [
    selectProductsDetailsState,
    (_: RootState, productId: ProductId) => productId,
  ],
  (state, productId) => state.errorById[productId] ?? null,
);

export {
  productsReducer,
  fetchProducts,
  fetchProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  toggleLike,
  setFilter,
  resetCreateState,
  resetProductMutations,
  selectProductsState,
  selectProductsEntitiesState,
  selectProductsListState,
  selectProductsFavoritesState,
  selectProductsDetailsState,
  selectProductsMutationsState,
  selectAllProducts,
  selectProductEntities,
  selectProductIds,
  selectProductById,
  selectFilter,
  selectVisibleProducts,
  selectLikedIds,
  selectFavoriteProducts,
  selectListStatus,
  selectListError,
  selectCreateStatus,
  selectCreateError,
  selectProductUpdateStatus,
  selectProductUpdateError,
  selectProductDeleteStatus,
  selectProductDeleteError,
  selectProductDetailsStatus,
  selectProductDetailsError,
};

export type { ProductsFilter, ProductId, ProductsFeatureState };
