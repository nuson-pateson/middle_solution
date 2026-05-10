from pydantic import BaseModel, ConfigDict


class EstimateRequest(BaseModel):
    floor: int
    total_floors: int
    rooms: int
    area: float
    living_area: float


class EstimateResponse(BaseModel):
    price_per_meter: int


class ErrorItem(BaseModel):
    error_code: str

    model_config = ConfigDict(use_enum_values=True)


class ValidationErrorsResponse(BaseModel):
    errors: list[ErrorItem]


class InternalErrorResponse(BaseModel):
    error_code: str
