import type { Product } from "../../api/fake-store";
import { ProductCard } from "../../components/product-card";
import type { ProductId } from "../../store/slices/products";
import type { AsyncStatus } from "../../store/slices/products/types";

type ProductsGridProps = {
  products: Array<Product>;
  likedIds: Record<ProductId, boolean>;
  deleteStatusById: Partial<Record<ProductId, AsyncStatus>>;
  hasDeleteErrors: boolean;
  onToggleLike: (id: ProductId) => void;
  onDelete: (id: ProductId) => void;
  onCardOpen: (id: ProductId) => void;
};

export function ProductsGrid({
  products,
  likedIds,
  deleteStatusById,
  hasDeleteErrors,
  onToggleLike,
  onDelete,
  onCardOpen,
}: ProductsGridProps) {
  return (
    <>
      {hasDeleteErrors && (
        <div className="products-page__loader" role="alert">
          Не удалось удалить некоторые продукты. Попробуйте ещё раз.
        </div>
      )}
      <section className="products-page__grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            liked={Boolean(likedIds[product.id])}
            isDeleting={deleteStatusById[product.id] === "pending"}
            onToggleLike={() => onToggleLike(product.id)}
            onDelete={() => onDelete(product.id)}
            onOpenDetails={() => onCardOpen(product.id)}
          />
        ))}
      </section>
    </>
  );
}
