type EstimateResultProps = {
  pricePerMeter: number;
  onReset?: () => void;
};

export function EstimateResult({ pricePerMeter, onReset }: EstimateResultProps) {
  return (
    <section className="state-panel" aria-label="Результат расчета">
      <p className="eyebrow">Оценочная стоимость</p>
      <h1>{pricePerMeter.toLocaleString('ru-RU')} ₽/м²</h1>
      {onReset ? (
        <button className="secondary-button" type="button" onClick={onReset}>
          Новый расчет
        </button>
      ) : null}
    </section>
  );
}
