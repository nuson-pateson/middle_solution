from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from backend.app.api.estimate import router as estimate_router


def create_app() -> FastAPI:
    app = FastAPI(title="Apartment price estimator")

    app.add_middleware(
        CORSMiddleware,
        allow_origin_regex=r"http://(localhost|127\.0\.0\.1):\d+",
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    app.include_router(estimate_router)

    @app.exception_handler(Exception)
    async def internal_error_handler(_, exc: Exception) -> JSONResponse:
        return JSONResponse(status_code=500, content={"error_code": "internal_error"})

    return app


app = create_app()
