import { test as base, expect } from '@playwright/test';

export const test = base.extend({
  authedPage: async ({ request, page }, use) => {
    // Здесь добавим авторизацию
  },
});

export { expect };