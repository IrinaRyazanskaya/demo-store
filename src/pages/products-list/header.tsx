import type { ProductsFilter } from "../../store/slices/products";

type HeaderProps = {
  currentFilter: ProductsFilter;
  onFilterChange: (filter: ProductsFilter) => void;
  onCreateProduct: () => void;
};

type Filter = {
  value: ProductsFilter;
  label: string;
};

const FILTERS: Filter[] = [
  { value: "all", label: "Все продукты" },
  { value: "favorites", label: "Избранное" },
];

export function Header({ currentFilter, onFilterChange, onCreateProduct }: HeaderProps) {
  return (
    <div className="products-page__header">
      <h1 className="products-page__title">Каталог продуктов</h1>
      <div className="products-page__toolbar">
        <button type="button" className="products-page__create-button" onClick={onCreateProduct}>
          Добавить товар
        </button>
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
