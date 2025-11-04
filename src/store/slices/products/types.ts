import type { Product } from "../../../api/fake-store";

type AsyncStatus = "idle" | "pending" | "succeeded" | "failed";
type ProductId = Product["id"];
type ProductsFilter = "all" | "favorites";
type ProductsCategoryFilter = "all" | Product["category"];

export type { AsyncStatus, ProductId, ProductsFilter, ProductsCategoryFilter };
