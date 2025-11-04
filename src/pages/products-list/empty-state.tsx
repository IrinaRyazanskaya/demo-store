type EmptyStateProps = {
  message: string;
};

export function EmptyState({ message }: EmptyStateProps) {
  return (
    <section className="products-page__state">
      <h2 className="products-page__state-title">Пока ничего нет</h2>
      <p className="products-page__state-description">{message}</p>
    </section>
  );
}

