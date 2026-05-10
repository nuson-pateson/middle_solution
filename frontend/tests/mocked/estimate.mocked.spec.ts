import { expect, type Page, test } from '@playwright/test';
import { allure } from 'allure-playwright';

async function fillValidForm(page: Page) {
  await page.getByLabel('Этаж', { exact: true }).fill('5');
  await page.getByLabel('Количество этажей в доме').fill('10');
  await page.getByLabel('Количество комнат').fill('2');
  await page.getByLabel('Площадь квартиры').fill('54.5');
  await page.getByLabel('Жилая площадь').fill('32');
}

test('Показывает разные виды ошибок валидации из мокированного ответа API', async ({ page }) => {
  await allure.step('Подменить ответ API ошибками для этажа и площади', async () => {
    await page.route('**/api/estimate', async (route) => {
      await route.fulfill({
        status: 422,
        contentType: 'application/json',
        body: JSON.stringify({
          errors: [
            { error_code: 'floor_less_than_min' },
            { error_code: 'area_less_than_or_equal_min' },
          ],
        }),
      });
    });
  });

  await allure.step('Открыть форму, заполнить данные и отправить расчет', async () => {
    await page.goto('/');
    await fillValidForm(page);
    await page.getByRole('button', { name: 'Рассчитать' }).click();
  });

  await allure.step('Проверить перевод кодов ошибок в сообщения', async () => {
    await expect(page.getByText('Этаж не может быть отрицательным')).toBeVisible();
    await expect(page.getByText('Площадь квартиры должна быть больше 0')).toBeVisible();
  });
});

test('Показывает несколько ошибок валидации одновременно', async ({ page }) => {
  await allure.step('Подменить ответ API списком из нескольких ошибок', async () => {
    await page.route('**/api/estimate', async (route) => {
      await route.fulfill({
        status: 422,
        contentType: 'application/json',
        body: JSON.stringify({
          errors: [
            { error_code: 'floor_greater_than_total_floors' },
            { error_code: 'rooms_greater_than_max' },
            { error_code: 'living_area_greater_than_area' },
          ],
        }),
      });
    });
  });

  await allure.step('Отправить форму расчета', async () => {
    await page.goto('/');
    await fillValidForm(page);
    await page.getByRole('button', { name: 'Рассчитать' }).click();
  });

  await allure.step('Проверить, что все ошибки отображаются пользователю', async () => {
    await expect(page.getByText('Этаж не может быть больше количества этажей в доме')).toBeVisible();
    await expect(page.getByText('Количество комнат не может быть больше 20')).toBeVisible();
    await expect(page.getByText('Жилая площадь не может быть больше площади квартиры')).toBeVisible();
  });
});

test('Показывает форму технической ошибки при HTTP 500', async ({ page }) => {
  await allure.step('Подменить ответ API внутренней ошибкой сервиса', async () => {
    await page.route('**/api/estimate', async (route) => {
      await route.fulfill({
        status: 500,
        contentType: 'application/json',
        body: JSON.stringify({ error_code: 'internal_error' }),
      });
    });
  });

  await allure.step('Отправить форму расчета', async () => {
    await page.goto('/');
    await fillValidForm(page);
    await page.getByRole('button', { name: 'Рассчитать' }).click();
  });

  await allure.step('Проверить отображение формы технической ошибки', async () => {
    await expect(page.getByLabel('Ошибка сервиса')).toContainText('Что-то пошло не так');
  });
});
