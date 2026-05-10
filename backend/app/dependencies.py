from backend.app.domain.estimator import EstimatorService


def get_estimator_service() -> EstimatorService:
    return EstimatorService()
