export type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: ProductRating;
};

export type ProductRating = {
  rate: number;
  count: number;
};

export type NewProduct = {
  title: string;
  price: number;
  description: string;
  image: string;
  category: string;
};

export type UpdateProduct = Partial<NewProduct>;

export type ListParams = {
  limit?: number;
  sort?: "asc" | "desc";
};

export type ApiError = {
  status: number;
  message: string;
  url: string;
};
