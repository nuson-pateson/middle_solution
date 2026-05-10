from enum import StrEnum


class ErrorCode(StrEnum):
    FLOOR_LESS_THAN_MIN = "floor_less_than_min"
    FLOOR_GREATER_THAN_MAX = "floor_greater_than_max"
    TOTAL_FLOORS_LESS_THAN_MIN = "total_floors_less_than_min"
    TOTAL_FLOORS_GREATER_THAN_MAX = "total_floors_greater_than_max"
    FLOOR_GREATER_THAN_TOTAL_FLOORS = "floor_greater_than_total_floors"
    ROOMS_LESS_THAN_MIN = "rooms_less_than_min"
    ROOMS_GREATER_THAN_MAX = "rooms_greater_than_max"
    AREA_LESS_THAN_OR_EQUAL_MIN = "area_less_than_or_equal_min"
    AREA_GREATER_THAN_OR_EQUAL_MAX = "area_greater_than_or_equal_max"
    LIVING_AREA_LESS_THAN_OR_EQUAL_MIN = "living_area_less_than_or_equal_min"
    LIVING_AREA_GREATER_THAN_OR_EQUAL_MAX = "living_area_greater_than_or_equal_max"
    LIVING_AREA_GREATER_THAN_AREA = "living_area_greater_than_area"
    INTERNAL_ERROR = "internal_error"


class ValidationErrorResult(Exception):
    def __init__(self, error_codes: list[ErrorCode]) -> None:
        self.error_codes = error_codes
        super().__init__(", ".join(error_codes))
