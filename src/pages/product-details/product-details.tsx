import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";

import { useDispatch, useSelector } from "../../store";
import { ProductDetailsCard } from "../../components/product-details-card";
import {
  fetchProductById,
  selectProductById,
  selectProductDetailsError,
  selectProductDetailsStatus,
} from "../../store/slices/products";

import "./product-details.css";

export function ProductDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const dispatch = useDispatch();

  const productId = Number(id);
  const isProductIdValid = Number.isInteger(productId) && productId > 0;

  const product = useSelector((state) => {
    if (!isProductIdValid) {
      return null;
    }
    return selectProductById(state, productId) ?? null;
  });
  const status = useSelector((state) => {
    if (!isProductIdValid) {
      return "idle";
    }
    return selectProductDetailsStatus(state, productId);
  });
  const error = useSelector((state) => {
    if (!isProductIdValid) {
      return null;
    }
    return selectProductDetailsError(state, productId);
  });

  useEffect(() => {
    if (!isProductIdValid) {
      return;
    }

    if (!product && status !== "pending") {
      dispatch(fetchProductById(productId));
    }
  }, [dispatch, isProductIdValid, product, productId, status]);

  const handleRetry = () => {
    if (isProductIdValid && status !== "pending") {
      dispatch(fetchProductById(productId));
    }
  };

  return (
    <main className="product-details">
      <Link to="/products" className="product-details__back">
        ← Вернуться к списку
      </Link>

      {!isProductIdValid && (
        <section className="product-details__state" role="alert">
          <h1 className="product-details__state-title">Некорректный идентификатор продукта</h1>
          <p className="product-details__state-description">
            Проверьте адрес страницы или вернитесь к списку товаров.
          </p>
        </section>
      )}

      {isProductIdValid && status === "pending" && !product && (
        <div className="product-details__loader">Загружаем данные продукта…</div>
      )}

      {isProductIdValid && status === "failed" && !product && (
        <section className="product-details__state" role="alert">
          <h1 className="product-details__state-title">Не удалось загрузить продукт</h1>
          <p className="product-details__state-description">{error}</p>
          <button type="button" className="product-details__retry" onClick={handleRetry}>
            Попробовать снова
          </button>
        </section>
      )}

      {isProductIdValid && status === "succeeded" && !product && (
        <section className="product-details__state" role="alert">
          <h1 className="product-details__state-title">Продукт не найден</h1>
          <p className="product-details__state-description">
            Возможно, он был удалён или временно недоступен.
          </p>
        </section>
      )}

      {isProductIdValid && product && (
        <ProductDetailsCard
          product={product}
          errorMessage={status === "failed" ? error : null}
        />
      )}
    </main>
  );
}
