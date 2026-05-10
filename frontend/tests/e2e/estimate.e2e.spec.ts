import { expect, type Page, test } from '@playwright/test';
import { allure } from 'allure-playwright';

async function fillForm(page: Page, values: Record<string, string>) {
  await page.getByLabel('Этаж', { exact: true }).fill(values.floor);
  await page.getByLabel('Количество этажей в доме').fill(values.totalFloors);
  await page.getByLabel('Количество комнат').fill(values.rooms);
  await page.getByLabel('Площадь квартиры').fill(values.area);
  await page.getByLabel('Жилая площадь').fill(values.livingArea);
}

test('Показывает стоимость квадратного метра после ввода корректных параметров квартиры', async ({ page }) => {
  await allure.step('Открыть форму расчета', async () => {
    await page.goto('/');
  });

  await allure.step('Ввести корректные параметры квартиры', async () => {
    await fillForm(page, {
      floor: '5',
      totalFloors: '10',
      rooms: '2',
      area: '54.5',
      livingArea: '32',
    });
  });

  await allure.step('Отправить форму', async () => {
    await page.getByRole('button', { name: 'Рассчитать' }).click();
  });

  await allure.step('Проверить отображение результата расчета', async () => {
    await expect(page.getByLabel('Результат расчета')).toContainText('100 000 ₽/м²');
  });
});

test('Показывает ошибки валидации после ввода некорректных параметров квартиры', async ({ page }) => {
  await allure.step('Открыть форму расчета', async () => {
    await page.goto('/');
  });

  await allure.step('Ввести параметры с ошибками валидации', async () => {
    await fillForm(page, {
      floor: '101',
      totalFloors: '10',
      rooms: '0',
      area: '40',
      livingArea: '50',
    });
  });

  await allure.step('Отправить форму', async () => {
    await page.getByRole('button', { name: 'Рассчитать' }).click();
  });

  await allure.step('Проверить отображение человекочитаемых ошибок', async () => {
    await expect(page.getByText('Этаж не может быть больше 100')).toBeVisible();
    await expect(page.getByText('Количество комнат должно быть больше 0')).toBeVisible();
    await expect(page.getByText('Жилая площадь не может быть больше площади квартиры')).toBeVisible();
  });
});
