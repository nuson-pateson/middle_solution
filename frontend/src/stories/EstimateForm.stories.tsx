import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import type { EstimateRequest } from '../api/estimateTypes';
import { EstimateForm, type FormValues } from '../components/EstimateForm';

const meta = {
  title: 'Estimator/EstimateForm',
  component: EstimateForm,
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof EstimateForm>;

export default meta;

type Story = StoryObj;

const emptyValues: FormValues = {
  floor: '',
  total_floors: '',
  rooms: '',
  area: '',
  living_area: '',
};

const filledValues: FormValues = {
  floor: '5',
  total_floors: '10',
  rooms: '2',
  area: '54.5',
  living_area: '32',
};

function StatefulForm({
  initialValues,
  errors = [],
  isSubmitting = false,
}: {
  initialValues: FormValues;
  errors?: Array<{ error_code: any }>;
  isSubmitting?: boolean;
}) {
  const [values, setValues] = useState<FormValues>(initialValues);

  return (
    <div style={{ width: 760 }}>
      <EstimateForm
        values={values}
        errors={errors}
        isSubmitting={isSubmitting}
        onChange={(name: keyof EstimateRequest, value: string) =>
          setValues((current) => ({ ...current, [name]: value }))
        }
        onSubmit={() => undefined}
      />
    </div>
  );
}

export const Empty: Story = {
  render: () => <StatefulForm initialValues={emptyValues} />,
};

export const Filled: Story = {
  render: () => <StatefulForm initialValues={filledValues} />,
};

export const SingleFieldError: Story = {
  render: () => (
    <StatefulForm initialValues={{ ...filledValues, floor: '-1' }} errors={[{ error_code: 'floor_less_than_min' }]} />
  ),
};

export const MultipleFieldErrors: Story = {
  render: () => (
    <StatefulForm
      initialValues={{ ...filledValues, floor: '101', rooms: '0', living_area: '60' }}
      errors={[
        { error_code: 'floor_greater_than_max' },
        { error_code: 'rooms_less_than_min' },
        { error_code: 'living_area_greater_than_area' },
      ]}
    />
  ),
};

export const Submitting: Story = {
  render: () => <StatefulForm initialValues={filledValues} isSubmitting />,
};
