
//Bring my Playwright toolbox”
//require → bring something
//@playwright/test → Playwright testing tool
//test → function to create a test

// This line tells Node.js: "I want to use Playwright testing features"
const { test } = require('@playwright/test');

// This creates ONE test
test('Login with valid credentials', async ({ page }) => {

  // Step 1: Open the login page
  await page.goto('http://localhost:5173/login');

  // Step 2: Type username
  await page.fill('#username','admin' );

  // Step 3: Type password
  await page.fill('#password', 'AdminPass123!');

  // Step 4: Click Sign In button
  await page.click('button:has-text("Sign In")');

  // Step 5: Wait so we can see result
  await page.waitForTimeout(5000);
});

//Manual:

// Open login page
// Enter username
// Enter password
// Click Sign In

//Automation:

// page.goto()
// page.fill()
// page.fill()
// page.click()

//What is async?
//You tell someone:
//Open browser
//Then type username
//Then type password
//You must wait for each step.
//async allows waiting.

//What is await?
//await means:“WAIT until this step is finished”
//Wait until page opens fully





