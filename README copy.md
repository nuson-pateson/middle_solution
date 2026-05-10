# Apartment price estimator

Учебный сервис оценки стоимости квадратного метра квартиры.

## Требования к окружению

- Python 3.12+
- Node.js и npm
- Task
- Java для генерации и serving Allure-отчета

## Основные команды

```bash
task backend
task frontend
task storybook
task test-backend
task test-e2e
task test-mock
task test-pact
task allure-generate
task allure-serve
```

Allure-команды используют `npx allure` из зависимостей проекта. Для их работы в окружении должен быть доступен `java`.
