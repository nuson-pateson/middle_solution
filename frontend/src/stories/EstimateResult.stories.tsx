import type { Meta, StoryObj } from '@storybook/react';
import { EstimateResult } from '../components/EstimateResult';

const meta = {
  title: 'Estimator/EstimateResult',
  component: EstimateResult,
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof EstimateResult>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Success: Story = {
  args: {
    pricePerMeter: 100000,
  },
};
