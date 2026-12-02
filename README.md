# UI-тесты Avito

Проект выполнен в рамках практической работы по архитектуре UI-тестов с использованием Playwright.

## Структура проекта

- `pages/` — Page Object классы:
  - `BasePage`
  - `MainPage`
  - `LoginPopupPage`
  - `ProfilePage`
- `tests/practice/` — UI-тесты.
- `helpers/` — вспомогательные функции.
- `fixtures/` — фикстуры Playwright.
- `playwright.config.js` — конфигурация тестов.

## Установка

```bash
npm ci
npx playwright install chromium
```

## Запуск тестов

Запустить все тесты практики:

```bash
npm test -- tests/practice
```

Запустить проверку пустой формы:

```bash
npm test -- tests/practice -g "пустая форма"
```

Повторить тесты три раза:

```bash
npm test -- tests/practice --repeat-each=3
```

Открыть HTML-отчёт:

```bash
npm run report
```

## Реализованный сценарий

Проверка отправки пустой формы авторизации:
- открытие главной страницы;
- переход к форме входа;
- отправка пустой формы;
- проверка сообщения «Email обязателен»;
- проверка сообщения «Пароль обязателен».

Тест успешно прошёл три последовательных запуска.
