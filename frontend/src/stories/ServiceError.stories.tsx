import type { Meta, StoryObj } from '@storybook/react';
import { ServiceError } from '../components/ServiceError';

const meta = {
  title: 'Estimator/ServiceError',
  component: ServiceError,
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof ServiceError>;

export default meta;

type Story = StoryObj<typeof meta>;

export const InternalError: Story = {};
