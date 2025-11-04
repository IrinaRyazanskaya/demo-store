import { configureStore, combineSlices } from "@reduxjs/toolkit";
import {
  type TypedUseSelectorHook,
  useDispatch as dispatchHook,
  useSelector as selectorHook,
} from "react-redux";

import { productsReducer } from "./slices/products";

const rootReducer = combineSlices({
  products: productsReducer,
});

const store = configureStore({
  reducer: rootReducer,
  devTools: import.meta.env.MODE === "development",
});

type AppDispatch = typeof store.dispatch;
type RootState = ReturnType<typeof rootReducer>;

const useDispatch: () => AppDispatch = () => dispatchHook<AppDispatch>();
const useSelector: TypedUseSelectorHook<RootState> = selectorHook;

export { store, rootReducer, useDispatch, useSelector };
export type { AppDispatch, RootState };
