import { fakeStoreHttp } from "./http-client";
import type { Product, NewProduct, UpdateProduct, ListParams } from "./types";

export async function getProducts(params: ListParams = {}): Promise<Product[]> {
  const { limit, sort } = params;
  return fakeStoreHttp.get<Product[]>("/products", {
    query: { limit, sort },
  });
}

export async function getCategories(): Promise<string[]> {
  return fakeStoreHttp.get<string[]>("/products/categories");
}

export async function getProductsByCategory(
  category: string,
  params: ListParams = {},
): Promise<Product[]> {
  const { limit, sort } = params;
  return fakeStoreHttp.get<Product[]>(`/products/category/${encodeURIComponent(category)}`, {
    query: { limit, sort },
  });
}

export async function getProductById(id: number): Promise<Product> {
  return fakeStoreHttp.get<Product>(`/products/${id}`);
}

export async function createProduct(payload: NewProduct): Promise<Product> {
  return fakeStoreHttp.post<Product>("/products", payload);
}

export async function updateProduct(id: number, payload: UpdateProduct): Promise<Product> {
  return fakeStoreHttp.put<Product>(`/products/${id}`, payload);
}

export async function deleteProduct(id: number): Promise<{ id: number }> {
  const deleted = await fakeStoreHttp.delete<Product>(`/products/${id}`);
  return { id: deleted.id };
}
