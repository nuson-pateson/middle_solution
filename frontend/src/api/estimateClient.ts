import type { EstimateClientResult, EstimateRequest, ValidationErrorsResponse } from './estimateTypes';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://127.0.0.1:8000';

export function createEstimateClient(baseUrl: string) {
  return async function estimatePrice(request: EstimateRequest): Promise<EstimateClientResult> {
    try {
      const response = await fetch(`${baseUrl}/api/estimate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(request),
      });

      if (response.ok) {
        return { type: 'success', data: await response.json() };
      }

      if (response.status === 422) {
        const data = (await response.json()) as ValidationErrorsResponse;
        return { type: 'validation_error', errors: data.errors };
      }

      return { type: 'service_error' };
    } catch {
      return { type: 'service_error' };
    }
  };
}

export const estimatePrice = createEstimateClient(API_BASE_URL);
