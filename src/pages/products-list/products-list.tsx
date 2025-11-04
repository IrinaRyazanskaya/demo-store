import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { Header } from "./header";
import { ProductsGrid } from "./products-grid";
import { EmptyState } from "./empty-state";
import { LoadingState } from "./loading-state";
import { ErrorState } from "./error-state";
import {
  deleteProduct,
  fetchProducts,
  selectFilter,
  selectLikedIds,
  selectListError,
  selectListStatus,
  selectProductsMutationsState,
  selectVisibleProducts,
  setFilter,
  toggleLike,
  type ProductId,
  type ProductsFilter,
} from "../../store/slices/products";
import { useDispatch, useSelector } from "../../store";

import "./products-list.css";

const EMPTY_STATE_MESSAGES: Record<ProductsFilter, string> = {
  all: "Список продуктов пуст. Попробуйте добавить новые товары.",
  favorites: "В избранном пока нет продуктов.",
};

export function ProductsListPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const products = useSelector(selectVisibleProducts);
  const filter = useSelector(selectFilter);
  const likedIds = useSelector(selectLikedIds);

  const loadingStatus = useSelector(selectListStatus);
  const loadingError = useSelector(selectListError);

  const mutations = useSelector(selectProductsMutationsState);

  useEffect(() => {
    if (loadingStatus === "idle") {
      dispatch(fetchProducts());
    }
  }, [dispatch, loadingStatus]);

  const handleRetry = () => {
    dispatch(fetchProducts());
  };

  const handleFilterChange = (nextFilter: ProductsFilter) => {
    dispatch(setFilter(nextFilter));
  };

  const handleCreateProduct = () => {
    navigate("/create-product");
  };

  const handleCardOpen = (productId: ProductId) => {
    navigate(`/product/${productId}`);
  };

  const handleToggleLike = (productId: ProductId) => {
    dispatch(toggleLike(productId));
  };

  const handleDeleteProduct = (productId: ProductId) => {
    dispatch(deleteProduct(productId));
  };

  const isInitialLoading = loadingStatus === "pending" && products.length === 0;
  const isLoadingFailed = loadingStatus === "failed";
  const isEmpty = products.length === 0;

  const deleteStatusById = mutations.deleteStatusById ?? {};
  const deleteErrorById = mutations.deleteErrorById ?? {};
  const hasDeleteErrors = Object.values(deleteErrorById).some(Boolean);

  return (
    <main className="products-page">
      <Header
        currentFilter={filter}
        onFilterChange={handleFilterChange}
        onCreateProduct={handleCreateProduct}
      />

      {isLoadingFailed && <ErrorState error={loadingError} onRetry={handleRetry} />}

      {!isLoadingFailed && isInitialLoading && <LoadingState />}

      {!isLoadingFailed && !isInitialLoading && isEmpty && (
        <EmptyState message={EMPTY_STATE_MESSAGES[filter]} />
      )}

      {!isLoadingFailed && !isInitialLoading && !isEmpty && (
        <ProductsGrid
          products={products}
          likedIds={likedIds}
          deleteStatusById={deleteStatusById}
          hasDeleteErrors={hasDeleteErrors}
          onToggleLike={handleToggleLike}
          onDelete={handleDeleteProduct}
          onCardOpen={handleCardOpen}
        />
      )}
    </main>
  );
}
