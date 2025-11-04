import type { Product } from "../../api/fake-store";

import "./product-details-card.css";

type ProductDetailsCardProps = {
  product: Product;
  errorMessage?: string | null;
};

export function ProductDetailsCard({ product, errorMessage = null }: ProductDetailsCardProps) {
  const hasError = Boolean(errorMessage);
  const ratingRate = product.rating?.rate;
  const ratingCount = product.rating?.count;
  let ratingText = "Рейтинг пока недоступен";

  if (
    typeof ratingRate === "number" &&
    Number.isFinite(ratingRate) &&
    typeof ratingCount === "number" &&
    Number.isFinite(ratingCount)
  ) {
    ratingText = `${ratingRate.toFixed(1)} / 5 · ${ratingCount} отзывов`;
  }

  return (
    <section className="product-details-card">
      <div className="product-details-card__media">
        <img
          className="product-details-card__image"
          src={product.image}
          alt={product.title}
          loading="lazy"
        />
      </div>

      <div className="product-details-card__info">
        <span className="product-details-card__category">{product.category}</span>
        <h1 className="product-details-card__title">{product.title}</h1>
        <p className="product-details-card__description">{product.description}</p>

        <div className="product-details-card__meta">
          <div className="product-details-card__meta-item">
            <span className="product-details-card__meta-term">Цена</span>
            <span className="product-details-card__meta-value">
              ${product.price.toFixed(2)}
            </span>
          </div>

          <div className="product-details-card__meta-item">
            <span className="product-details-card__meta-term">Рейтинг</span>
            <span className="product-details-card__meta-value">{ratingText}</span>
          </div>
        </div>

        {hasError && (
          <p className="product-details-card__inline-error">
            {errorMessage}
          </p>
        )}
      </div>
    </section>
  );
}
