
import { Page } from '@playwright/test';

export class LoginPage { //We are creating a class named LoginPage, This class will contain:Login page actions, Login page elements
  constructor(private page: Page) {}  //Constructor runs when we create this class.It sends the Playwright page into this class.Store Playwright page inside class.

  async gotoLogin() {
    await this.page.goto('/tracker/login');
  }

  async login(username: string, password: string) {
    await this.page.locator('input[name="username"]').fill(username);
    await this.page.locator('input[type="password"]').fill(password);
    await this.page.getByRole('button', { name: /sign in/i }).click();
  }
}




//Think like this:
// LoginPage = Person who knows how to login
// DashboardPage = Person who knows how to verify dashboard
// Test file = Manager telling them what to do

// Manager:
// "Go login"
// "Now check dashboard"

//LoginPage.ts → Contains actions
// login.spec.ts → Contains test
// Constructor → Stores browser page
// async → Function takes time
// await → Wait until step completes
// class → Blueprint
// method → Function inside class
// expect → Used for validation (you don’t have it yet)

//Assertion = Checking if something is correct.
//Assertion is how we decide PASS or FAIL.
//checking part = assertion
//Assertion = Validation = Checking expected result
//expect()is used to do assertions.