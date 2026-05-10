from fastapi import APIRouter, Depends
from fastapi.responses import JSONResponse

from backend.app.dependencies import get_estimator_service
from backend.app.domain.errors import ErrorCode, ValidationErrorResult
from backend.app.domain.estimator import EstimatorService
from backend.app.domain.models import ApartmentParams
from backend.app.schemas.estimate import (
    EstimateRequest,
    EstimateResponse,
    InternalErrorResponse,
    ValidationErrorsResponse,
)

router = APIRouter(prefix="/api", tags=["estimate"])


@router.post(
    "/estimate",
    response_model=EstimateResponse,
    responses={
        422: {"model": ValidationErrorsResponse},
        500: {"model": InternalErrorResponse},
    },
)
def estimate_price(
    request: EstimateRequest,
    service: EstimatorService = Depends(get_estimator_service),
) -> EstimateResponse | JSONResponse:
    params = ApartmentParams(
        floor=request.floor,
        total_floors=request.total_floors,
        rooms=request.rooms,
        area=request.area,
        living_area=request.living_area,
    )

    try:
        result = service.estimate(params)
    except ValidationErrorResult as exc:
        return JSONResponse(
            status_code=422,
            content={"errors": [{"error_code": code.value} for code in exc.error_codes]},
        )
    except Exception:
        return JSONResponse(
            status_code=500,
            content={"error_code": ErrorCode.INTERNAL_ERROR.value},
        )

    return EstimateResponse(price_per_meter=result.price_per_meter)
