import allure
from fastapi.testclient import TestClient

from backend.app.dependencies import get_estimator_service
from backend.app.main import create_app


class FailingEstimatorService:
    def estimate(self, _):
        raise RuntimeError("service is unavailable")


def create_test_client() -> TestClient:
    app = create_app()
    return TestClient(app)


@allure.title("Backend возвращает стоимость квадратного метра для корректного запроса")
def test_estimate_returns_price_for_valid_request():
    client = create_test_client()

    with allure.step("Отправить корректные параметры квартиры"):
        response = client.post(
            "/api/estimate",
            json={
                "floor": 5,
                "total_floors": 10,
                "rooms": 2,
                "area": 54.5,
                "living_area": 32.0,
            },
        )

    with allure.step("Проверить успешный HTTP-статус и структуру ответа"):
        assert response.status_code == 200
        assert response.json() == {"price_per_meter": 100000}


@allure.title("Backend возвращает код ошибки для одного невалидного поля")
def test_estimate_returns_validation_error_for_single_invalid_field():
    client = create_test_client()

    with allure.step("Отправить запрос с отрицательным этажом"):
        response = client.post(
            "/api/estimate",
            json={
                "floor": -1,
                "total_floors": 10,
                "rooms": 2,
                "area": 54.5,
                "living_area": 32.0,
            },
        )

    with allure.step("Проверить HTTP 422 и код ошибки этажа"):
        assert response.status_code == 422
        assert response.json() == {
            "errors": [{"error_code": "floor_less_than_min"}],
        }


@allure.title("Backend возвращает все найденные ошибки валидации")
def test_estimate_returns_all_validation_errors():
    client = create_test_client()

    with allure.step("Отправить запрос с несколькими невалидными значениями"):
        response = client.post(
            "/api/estimate",
            json={
                "floor": 101,
                "total_floors": 10,
                "rooms": 0,
                "area": 40,
                "living_area": 50,
            },
        )

    with allure.step("Проверить HTTP 422 и список всех ошибок"):
        assert response.status_code == 422
        assert response.json() == {
            "errors": [
                {"error_code": "floor_greater_than_max"},
                {"error_code": "rooms_less_than_min"},
                {"error_code": "living_area_greater_than_area"},
            ],
        }


@allure.title("Backend возвращает HTTP 500 при внутренней ошибке сервиса")
def test_estimate_returns_internal_error_when_service_fails():
    app = create_app()
    app.dependency_overrides[get_estimator_service] = lambda: FailingEstimatorService()
    client = TestClient(app)

    with allure.step("Отправить корректный запрос при подмененном падающем сервисе"):
        response = client.post(
            "/api/estimate",
            json={
                "floor": 5,
                "total_floors": 10,
                "rooms": 2,
                "area": 54.5,
                "living_area": 32.0,
            },
        )

    with allure.step("Проверить HTTP 500 и код внутренней ошибки"):
        assert response.status_code == 500
        assert response.json() == {"error_code": "internal_error"}
