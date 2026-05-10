import json
from pathlib import Path

import allure
import pytest
from fastapi.testclient import TestClient

from backend.app.dependencies import get_estimator_service
from backend.app.main import create_app

PACT_FILE = Path("pacts/apartment-estimator-frontend-apartment-estimator-backend.json")


class FailingEstimatorService:
    def estimate(self, _):
        raise RuntimeError("service is unavailable")


def load_interactions():
    if not PACT_FILE.exists():
        pytest.skip("Pact file is not generated yet. Run frontend consumer pact tests first.", allow_module_level=True)

    with PACT_FILE.open(encoding="utf-8") as file:
        pact = json.load(file)

    return pact["interactions"]


@allure.title("Backend соответствует Pact-контракту frontend")
@pytest.mark.parametrize("interaction", load_interactions())
def test_backend_matches_frontend_pact(interaction):
    app = create_app()
    if interaction["description"] == "an estimate request while service is unavailable":
        app.dependency_overrides[get_estimator_service] = lambda: FailingEstimatorService()

    client = TestClient(app)
    request = interaction["request"]
    expected_response = interaction["response"]

    with allure.step(f"Выполнить provider-запрос: {interaction['description']}"):
        response = client.request(
            request["method"],
            request["path"],
            json=request.get("body"),
        )

    with allure.step("Проверить HTTP-статус и тело ответа по Pact-контракту"):
        assert response.status_code == expected_response["status"]
        assert response.json() == expected_response["body"]
