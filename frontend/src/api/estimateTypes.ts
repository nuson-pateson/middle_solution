export type EstimateRequest = {
  floor: number;
  total_floors: number;
  rooms: number;
  area: number;
  living_area: number;
};

export type EstimateResponse = {
  price_per_meter: number;
};

export type ErrorCode =
  | 'floor_less_than_min'
  | 'floor_greater_than_max'
  | 'total_floors_less_than_min'
  | 'total_floors_greater_than_max'
  | 'floor_greater_than_total_floors'
  | 'rooms_less_than_min'
  | 'rooms_greater_than_max'
  | 'area_less_than_or_equal_min'
  | 'area_greater_than_or_equal_max'
  | 'living_area_less_than_or_equal_min'
  | 'living_area_greater_than_or_equal_max'
  | 'living_area_greater_than_area'
  | 'internal_error';

export type ValidationErrorItem = {
  error_code: ErrorCode;
};

export type ValidationErrorsResponse = {
  errors: ValidationErrorItem[];
};

export type InternalErrorResponse = {
  error_code: 'internal_error';
};

export type EstimateClientResult =
  | { type: 'success'; data: EstimateResponse }
  | { type: 'validation_error'; errors: ValidationErrorItem[] }
  | { type: 'service_error' };
