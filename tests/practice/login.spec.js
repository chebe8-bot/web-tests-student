import { test, expect } from '@playwright/test';
import { MainPage } from '../../pages/mainPage.js';
import { LoginPopupPage } from '../../pages/loginPopupPage.js';

test('пустая форма показывает ошибки email и пароля', async ({ page }) => {
  const mainPage = new MainPage(page);
  const loginPopupPage = new LoginPopupPage(page);

  await mainPage.open('/');
  await mainPage.openLogin();
  await loginPopupPage.submit();

  await expect(loginPopupPage.emailError).toHaveText('Email обязателен');
  await expect(loginPopupPage.passwordError).toHaveText('Пароль обязателен');
});