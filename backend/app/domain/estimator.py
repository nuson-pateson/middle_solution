from backend.app.domain.errors import ErrorCode, ValidationErrorResult
from backend.app.domain.models import ApartmentParams, EstimateResult


class EstimatorService:
    def estimate(self, params: ApartmentParams) -> EstimateResult:
        errors = self._validate(params)
        if errors:
            raise ValidationErrorResult(errors)

        return EstimateResult(price_per_meter=self._calculate_price(params))

    def _validate(self, params: ApartmentParams) -> list[ErrorCode]:
        errors: list[ErrorCode] = []

        is_floor_valid = True
        is_total_floors_valid = True
        is_area_valid = True
        is_living_area_valid = True

        if params.floor < 0:
            errors.append(ErrorCode.FLOOR_LESS_THAN_MIN)
            is_floor_valid = False
        if params.floor > 100:
            errors.append(ErrorCode.FLOOR_GREATER_THAN_MAX)
            is_floor_valid = False

        if params.total_floors < 1:
            errors.append(ErrorCode.TOTAL_FLOORS_LESS_THAN_MIN)
            is_total_floors_valid = False
        if params.total_floors > 100:
            errors.append(ErrorCode.TOTAL_FLOORS_GREATER_THAN_MAX)
            is_total_floors_valid = False

        if is_floor_valid and is_total_floors_valid and params.floor > params.total_floors:
            errors.append(ErrorCode.FLOOR_GREATER_THAN_TOTAL_FLOORS)

        if params.rooms < 1:
            errors.append(ErrorCode.ROOMS_LESS_THAN_MIN)
        if params.rooms > 20:
            errors.append(ErrorCode.ROOMS_GREATER_THAN_MAX)

        if params.area <= 0:
            errors.append(ErrorCode.AREA_LESS_THAN_OR_EQUAL_MIN)
            is_area_valid = False
        if params.area >= 10000:
            errors.append(ErrorCode.AREA_GREATER_THAN_OR_EQUAL_MAX)
            is_area_valid = False

        if params.living_area <= 0:
            errors.append(ErrorCode.LIVING_AREA_LESS_THAN_OR_EQUAL_MIN)
            is_living_area_valid = False
        if params.living_area >= 10000:
            errors.append(ErrorCode.LIVING_AREA_GREATER_THAN_OR_EQUAL_MAX)
            is_living_area_valid = False

        if is_living_area_valid and is_area_valid and params.living_area > params.area:
            errors.append(ErrorCode.LIVING_AREA_GREATER_THAN_AREA)

        return errors

    def _calculate_price(self, params: ApartmentParams) -> int:
        if params.floor == 0:
            return 80000
        if params.floor == 1:
            return 90000
        if params.floor == params.total_floors:
            return 95000
        if params.rooms >= 4:
            return 110000
        return 100000
