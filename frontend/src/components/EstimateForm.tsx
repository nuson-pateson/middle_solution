import type { FormEvent } from 'react';
import { ERROR_FIELD_MAP, ERROR_MESSAGES } from '../api/errorMessages';
import type { ErrorCode, EstimateRequest, ValidationErrorItem } from '../api/estimateTypes';

type FormValues = Record<keyof EstimateRequest, string>;

type EstimateFormProps = {
  values: FormValues;
  errors?: ValidationErrorItem[];
  isSubmitting?: boolean;
  onChange: (name: keyof EstimateRequest, value: string) => void;
  onSubmit: () => void;
};

const fields: Array<{ name: keyof EstimateRequest; label: string; step?: string }> = [
  { name: 'floor', label: 'Этаж' },
  { name: 'total_floors', label: 'Количество этажей в доме' },
  { name: 'rooms', label: 'Количество комнат' },
  { name: 'area', label: 'Площадь квартиры', step: '0.1' },
  { name: 'living_area', label: 'Жилая площадь', step: '0.1' },
];

function groupErrors(errors: ValidationErrorItem[] = []) {
  const grouped: Partial<Record<keyof EstimateRequest, string[]>> = {};

  for (const error of errors) {
    const field = ERROR_FIELD_MAP[error.error_code as ErrorCode] as keyof EstimateRequest | undefined;
    if (!field) {
      continue;
    }
    grouped[field] = [...(grouped[field] ?? []), ERROR_MESSAGES[error.error_code]];
  }

  return grouped;
}

export function EstimateForm({ values, errors = [], isSubmitting = false, onChange, onSubmit }: EstimateFormProps) {
  const groupedErrors = groupErrors(errors);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit();
  }

  return (
    <form className="estimate-form" onSubmit={handleSubmit} aria-label="Форма расчета стоимости">
      <div className="form-grid">
        {fields.map((field) => (
          <label className="field" key={field.name}>
            <span>{field.label}</span>
            <input
              name={field.name}
              type="number"
              step={field.step ?? '1'}
              value={values[field.name]}
              aria-invalid={Boolean(groupedErrors[field.name])}
              aria-describedby={`${field.name}-errors`}
              onChange={(event) => onChange(field.name, event.target.value)}
            />
            <span className="field-errors" id={`${field.name}-errors`} aria-live="polite">
              {(groupedErrors[field.name] ?? []).map((message) => (
                <span key={message}>{message}</span>
              ))}
            </span>
          </label>
        ))}
      </div>
      <button className="primary-button" type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Расчет...' : 'Рассчитать'}
      </button>
    </form>
  );
}

export type { FormValues };
