import { PactV3 } from '@pact-foundation/pact';
import { describe, expect, it } from 'vitest';
import { createEstimateClient } from '../../src/api/estimateClient';

const requestBody = {
  floor: 5,
  total_floors: 10,
  rooms: 2,
  area: 54.5,
  living_area: 32,
};

const provider = new PactV3({
  consumer: 'apartment-estimator-frontend',
  provider: 'apartment-estimator-backend',
  dir: 'pacts',
});

describe('Estimate API contract', () => {
  it('describes successful estimate response', async () => {
    provider
      .given('estimate service is available')
      .uponReceiving('a valid estimate request')
      .withRequest({
        method: 'POST',
        path: '/api/estimate',
        headers: { 'Content-Type': 'application/json' },
        body: requestBody,
      })
      .willRespondWith({
        status: 200,
        headers: { 'Content-Type': 'application/json' },
        body: { price_per_meter: 100000 },
      });

    await provider.executeTest(async (mockServer) => {
      const estimatePrice = createEstimateClient(mockServer.url);
      const result = await estimatePrice(requestBody);

      expect(result).toEqual({ type: 'success', data: { price_per_meter: 100000 } });
    });
  });

  it('describes validation errors response', async () => {
    provider
      .given('request contains validation errors')
      .uponReceiving('an invalid estimate request')
      .withRequest({
        method: 'POST',
        path: '/api/estimate',
        headers: { 'Content-Type': 'application/json' },
        body: { ...requestBody, floor: 101, living_area: 60 },
      })
      .willRespondWith({
        status: 422,
        headers: { 'Content-Type': 'application/json' },
        body: {
          errors: [
            { error_code: 'floor_greater_than_max' },
            { error_code: 'living_area_greater_than_area' },
          ],
        },
      });

    await provider.executeTest(async (mockServer) => {
      const estimatePrice = createEstimateClient(mockServer.url);
      const result = await estimatePrice({ ...requestBody, floor: 101, living_area: 60 });

      expect(result).toEqual({
        type: 'validation_error',
        errors: [
          { error_code: 'floor_greater_than_max' },
          { error_code: 'living_area_greater_than_area' },
        ],
      });
    });
  });

  it('describes internal service error response', async () => {
    provider
      .given('estimate service fails')
      .uponReceiving('an estimate request while service is unavailable')
      .withRequest({
        method: 'POST',
        path: '/api/estimate',
        headers: { 'Content-Type': 'application/json' },
        body: requestBody,
      })
      .willRespondWith({
        status: 500,
        headers: { 'Content-Type': 'application/json' },
        body: { error_code: 'internal_error' },
      });

    await provider.executeTest(async (mockServer) => {
      const estimatePrice = createEstimateClient(mockServer.url);
      const result = await estimatePrice(requestBody);

      expect(result).toEqual({ type: 'service_error' });
    });
  });
});
