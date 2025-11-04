type ErrorStateProps = {
  error: string | null;
  onRetry: () => void;
};

export function ErrorState({ error, onRetry }: ErrorStateProps) {
  return (
    <section className="products-page__state">
      <h2 className="products-page__state-title">Не удалось загрузить список</h2>
      <p className="products-page__state-description">{error}</p>
      <button type="button" className="products-page__retry" onClick={onRetry}>
        Попробовать снова
      </button>
    </section>
  );
}
