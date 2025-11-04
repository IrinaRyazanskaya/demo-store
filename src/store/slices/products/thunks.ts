import { createAsyncThunk } from "@reduxjs/toolkit";

import type { ListParams, NewProduct, Product, UpdateProduct } from "../../../api/fake-store";
import {
  createProduct as createProductApi,
  deleteProduct as deleteProductApi,
  getProductById,
  getProducts,
  updateProduct as updateProductApi,
} from "../../../api/fake-store";

const fallbackMessages = {
  fetchList: "Не удалось получить список продуктов",
  fetchById: "Не удалось получить данные продукта",
  create: "Не удалось создать продукт",
  update: "Не удалось обновить продукт",
  delete: "Не удалось удалить продукт",
} as const;

function extractErrorMessage(error: unknown, fallback: string): string {
  if (typeof error === "string" && error.trim()) {
    return error;
  }

  if (error && typeof error === "object" && "message" in error) {
    const message = (error as { message?: unknown }).message;
    if (typeof message === "string" && message.trim()) {
      return message;
    }
  }

  return fallback;
}

const fetchProducts = createAsyncThunk<Product[], ListParams | undefined, { rejectValue: string }>(
  "products/fetchAll",
  async (params = {}, { rejectWithValue }) => {
    try {
      const products = await getProducts(params);
      return products;
    } catch (error) {
      return rejectWithValue(extractErrorMessage(error, fallbackMessages.fetchList));
    }
  },
);

const fetchProductById = createAsyncThunk<Product, Product["id"], { rejectValue: string }>(
  "products/fetchById",
  async (id, { rejectWithValue }) => {
    try {
      const product = await getProductById(id);
      return product;
    } catch (error) {
      return rejectWithValue(extractErrorMessage(error, fallbackMessages.fetchById));
    }
  },
);

const createProduct = createAsyncThunk<Product, NewProduct, { rejectValue: string }>(
  "products/create",
  async (payload, { rejectWithValue }) => {
    try {
      const product = await createProductApi(payload);
      return product;
    } catch (error) {
      return rejectWithValue(extractErrorMessage(error, fallbackMessages.create));
    }
  },
);

const updateProduct = createAsyncThunk<
  Product,
  { id: Product["id"]; changes: UpdateProduct },
  { rejectValue: string }
>("products/update", async ({ id, changes }, { rejectWithValue }) => {
  try {
    const product = await updateProductApi(id, changes);
    return product;
  } catch (error) {
    return rejectWithValue(extractErrorMessage(error, fallbackMessages.update));
  }
});

const deleteProduct = createAsyncThunk<Product["id"], Product["id"], { rejectValue: string }>(
  "products/delete",
  async (id, { rejectWithValue }) => {
    try {
      const response = await deleteProductApi(id);
      return response.id;
    } catch (error) {
      return rejectWithValue(extractErrorMessage(error, fallbackMessages.delete));
    }
  },
);

export {
  fetchProducts,
  fetchProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  fallbackMessages,
};
