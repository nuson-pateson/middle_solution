import { useState } from 'react';
import { estimatePrice } from '../api/estimateClient';
import type { EstimateRequest, ValidationErrorItem } from '../api/estimateTypes';
import { EstimateForm, type FormValues } from '../components/EstimateForm';
import { EstimateResult } from '../components/EstimateResult';
import { ServiceError } from '../components/ServiceError';

const initialValues: FormValues = {
  floor: '',
  total_floors: '',
  rooms: '',
  area: '',
  living_area: '',
};

type PageState =
  | { type: 'form'; errors?: ValidationErrorItem[]; isSubmitting?: boolean }
  | { type: 'success'; pricePerMeter: number }
  | { type: 'service_error' };

function toRequest(values: FormValues): EstimateRequest {
  return {
    floor: Number(values.floor),
    total_floors: Number(values.total_floors),
    rooms: Number(values.rooms),
    area: Number(values.area),
    living_area: Number(values.living_area),
  };
}

export function EstimatePage() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [state, setState] = useState<PageState>({ type: 'form' });

  function updateValue(name: keyof EstimateRequest, value: string) {
    setValues((current) => ({ ...current, [name]: value }));
  }

  async function submit() {
    setState({ type: 'form', isSubmitting: true });
    const result = await estimatePrice(toRequest(values));

    if (result.type === 'success') {
      setState({ type: 'success', pricePerMeter: result.data.price_per_meter });
      return;
    }

    if (result.type === 'validation_error') {
      setState({ type: 'form', errors: result.errors });
      return;
    }

    setState({ type: 'service_error' });
  }

  function reset() {
    setState({ type: 'form' });
  }

  return (
    <main className="app-shell">
      <section className="intro">
        <p className="eyebrow">Учебный сервис</p>
        <h1>Оценка стоимости квадратного метра</h1>
      </section>

      {state.type === 'form' ? (
        <EstimateForm
          values={values}
          errors={state.errors}
          isSubmitting={state.isSubmitting}
          onChange={updateValue}
          onSubmit={submit}
        />
      ) : null}
      {state.type === 'success' ? <EstimateResult pricePerMeter={state.pricePerMeter} onReset={reset} /> : null}
      {state.type === 'service_error' ? <ServiceError onRetry={reset} /> : null}
    </main>
  );
}
