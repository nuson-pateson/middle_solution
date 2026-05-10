import type { ErrorCode } from './estimateTypes';

export const ERROR_MESSAGES: Record<ErrorCode, string> = {
  floor_less_than_min: 'Этаж не может быть отрицательным',
  floor_greater_than_max: 'Этаж не может быть больше 100',
  total_floors_less_than_min: 'Количество этажей в доме должно быть больше 0',
  total_floors_greater_than_max: 'Количество этажей в доме не может быть больше 100',
  floor_greater_than_total_floors: 'Этаж не может быть больше количества этажей в доме',
  rooms_less_than_min: 'Количество комнат должно быть больше 0',
  rooms_greater_than_max: 'Количество комнат не может быть больше 20',
  area_less_than_or_equal_min: 'Площадь квартиры должна быть больше 0',
  area_greater_than_or_equal_max: 'Площадь квартиры должна быть меньше 10000',
  living_area_less_than_or_equal_min: 'Жилая площадь должна быть больше 0',
  living_area_greater_than_or_equal_max: 'Жилая площадь должна быть меньше 10000',
  living_area_greater_than_area: 'Жилая площадь не может быть больше площади квартиры',
  internal_error: 'Что-то пошло не так',
};

export const ERROR_FIELD_MAP: Partial<Record<ErrorCode, string>> = {
  floor_less_than_min: 'floor',
  floor_greater_than_max: 'floor',
  floor_greater_than_total_floors: 'floor',
  total_floors_less_than_min: 'total_floors',
  total_floors_greater_than_max: 'total_floors',
  rooms_less_than_min: 'rooms',
  rooms_greater_than_max: 'rooms',
  area_less_than_or_equal_min: 'area',
  area_greater_than_or_equal_max: 'area',
  living_area_less_than_or_equal_min: 'living_area',
  living_area_greater_than_or_equal_max: 'living_area',
  living_area_greater_than_area: 'living_area',
};
