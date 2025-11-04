import type { MouseEvent } from "react";

import type { Product } from "../../api/fake-store";
import deleteIcon from "./icons/delete.svg";
import likeActiveIcon from "./icons/like-active.svg";
import likeIcon from "./icons/like.svg";

import "./product-card.css";

type ProductCardProps = {
  product: Product;
  liked: boolean;
  isDeleting?: boolean;
  onToggleLike: () => void;
  onDelete: () => void;
  onOpenDetails?: () => void;
};

export function ProductCard({
  product,
  liked,
  isDeleting = false,
  onToggleLike,
  onDelete,
  onOpenDetails,
}: ProductCardProps) {
  const handleLikeClick = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    event.preventDefault();
    onToggleLike();
  };

  const handleDeleteClick = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    event.preventDefault();
    if (!isDeleting) {
      onDelete();
    }
  };

  const handleCardClick = () => {
    if (!isDeleting) {
      onOpenDetails?.();
    }
  };

  const className = `product-card${isDeleting ? " product-card_disabled" : ""}`;
  const likeButtonClassName = `product-card__icon-button product-card__icon-button_like${
    liked ? " product-card__icon-button_like_active" : ""
  }`;

  return (
    <article className={className} onClick={handleCardClick}>
      <div className="product-card__media">
        <img
          className="product-card__image"
          src={product.image}
          alt={product.title}
          loading="lazy"
        />
      </div>
      <span className="product-card__category">{product.category}</span>
      <h3 className="product-card__title">{product.title}</h3>
      <p className="product-card__description">{product.description}</p>
      <div className="product-card__footer">
        <span className="product-card__price">${product.price.toFixed(2)}</span>
        <div className="product-card__actions">
          <button type="button" className={likeButtonClassName} onClick={handleLikeClick}>
            <img
              className="product-card__icon"
              src={liked ? likeActiveIcon : likeIcon}
              alt="Иконка лайка"
            />
          </button>
          <button
            type="button"
            className="product-card__icon-button product-card__icon-button_delete"
            disabled={isDeleting}
            onClick={handleDeleteClick}
          >
            <img className="product-card__icon" src={deleteIcon} alt="Иконка удаления" />
          </button>
        </div>
      </div>
    </article>
  );
}
