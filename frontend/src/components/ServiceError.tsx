type ServiceErrorProps = {
  onRetry?: () => void;
};

export function ServiceError({ onRetry }: ServiceErrorProps) {
  return (
    <section className="state-panel error-panel" aria-label="Ошибка сервиса">
      <p className="eyebrow">Сервис недоступен</p>
      <h1>Что-то пошло не так</h1>
      <p>Попробуйте повторить расчет позже.</p>
      {onRetry ? (
        <button className="secondary-button" type="button" onClick={onRetry}>
          Вернуться к форме
        </button>
      ) : null}
    </section>
  );
}
