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
  selectSearchQuery,
  selectCategoryFilter,
  selectAvailableCategories,
  selectLikedIds,
  selectListError,
  selectListStatus,
  selectProductsMutationsState,
  selectVisibleProducts,
  setFilter,
  setSearchQuery,
  setCategoryFilter,
  toggleLike,
  type ProductId,
  type ProductsFilter,
  type ProductsCategoryFilter,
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
  const searchQuery = useSelector(selectSearchQuery);
  const categoryFilter = useSelector(selectCategoryFilter);
  const availableCategories = useSelector(selectAvailableCategories);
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

  const handleSearchChange = (value: string) => {
    dispatch(setSearchQuery(value));
  };

  const handleCategoryChange = (nextCategory: ProductsCategoryFilter) => {
    dispatch(setCategoryFilter(nextCategory));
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
  const trimmedQuery = searchQuery.trim();
  const isSearchApplied = trimmedQuery.length > 0;
  const isCategoryApplied = categoryFilter !== "all";
  const emptyStateMessage = (() => {
    if (isSearchApplied && isCategoryApplied) {
      return `По запросу "${trimmedQuery}" в категории "${categoryFilter}" ничего не найдено.`;
    }
    if (isSearchApplied) {
      return `По запросу "${trimmedQuery}" ничего не найдено.`;
    }
    if (isCategoryApplied) {
      return `В категории "${categoryFilter}" пока нет продуктов.`;
    }
    return EMPTY_STATE_MESSAGES[filter];
  })();

  return (
    <main className="products-page">
      <Header
        currentFilter={filter}
        onFilterChange={handleFilterChange}
        onCreateProduct={handleCreateProduct}
        searchQuery={searchQuery}
        categoryFilter={categoryFilter}
        categories={availableCategories}
        onSearchChange={handleSearchChange}
        onCategoryChange={handleCategoryChange}
      />

      {isLoadingFailed && <ErrorState error={loadingError} onRetry={handleRetry} />}

      {!isLoadingFailed && isInitialLoading && <LoadingState />}

      {!isLoadingFailed && !isInitialLoading && isEmpty && (
        <EmptyState message={emptyStateMessage} />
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
