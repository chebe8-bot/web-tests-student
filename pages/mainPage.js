import { BasePage } from './basePage.js';

export class MainPage extends BasePage {
  constructor(page) {
    super(page);

    this.loginButton = page.locator(
      '[data-marker="login-button-desktop"]'
    );
    this.userMenu = page.locator(
      '[data-marker="header-user-menu"]'
    );
    this.profileButton = page.locator(
      '[data-marker="profile"]'
    );
  }

  async openLogin() {
    await this.loginButton.click();
  }

  async openProfile() {
    await this.userMenu.click();
    await this.profileButton.click();
  }
}

