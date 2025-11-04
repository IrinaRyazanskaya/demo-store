import type { ChangeEvent } from "react";

import type { ProductsCategoryFilter, ProductsFilter } from "../../store/slices/products";

type HeaderProps = {
  currentFilter: ProductsFilter;
  onFilterChange: (filter: ProductsFilter) => void;
  onCreateProduct: () => void;
  searchQuery: string;
  categoryFilter: ProductsCategoryFilter;
  categories: string[];
  onSearchChange: (value: string) => void;
  onCategoryChange: (filter: ProductsCategoryFilter) => void;
};

type Filter = {
  value: ProductsFilter;
  label: string;
};

const FILTERS: Filter[] = [
  { value: "all", label: "Все продукты" },
  { value: "favorites", label: "Избранное" },
];

export function Header({
  currentFilter,
  onFilterChange,
  onCreateProduct,
  searchQuery,
  categoryFilter,
  categories,
  onSearchChange,
  onCategoryChange,
}: HeaderProps) {
  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
    onSearchChange(event.target.value);
  };

  const handleCategoryChange = (event: ChangeEvent<HTMLSelectElement>) => {
    onCategoryChange(event.target.value as ProductsCategoryFilter);
  };

  return (
    <div className="products-page__header">
      <h1 className="products-page__title">Каталог продуктов</h1>
      <div className="products-page__toolbar">
        <button type="button" className="products-page__create-button" onClick={onCreateProduct}>
          Добавить товар
        </button>
        <div className="products-page__search-controls">
          <input
            type="search"
            className="products-page__search-input"
            placeholder="Поиск по названию"
            value={searchQuery}
            onChange={handleSearchChange}
          />
          <select
            className="products-page__category-select"
            value={categoryFilter}
            onChange={handleCategoryChange}
          >
            <option value="all">Все категории</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
        <div className="products-page__filters">
          {FILTERS.map(({ value, label }) => {
            const isActive = currentFilter === value;
            const className = `products-page__filter${
              isActive ? " products-page__filter_active" : ""
            }`;
            return (
              <button
                key={value}
                type="button"
                className={className}
                onClick={() => onFilterChange(value)}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
