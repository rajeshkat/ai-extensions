/**
 * Collection of default prompts for different use cases (ICE POT Format)
 */
export const DEFAULT_PROMPTS = {
 
  /**
   * Selenium Java Page Object Prompt (No Test Class)
   */
  SELENIUM_JAVA_PAGE_ONLY: `
    Instructions:
    - Generate ONLY a Selenium Java Page Object Class (no test code).
    - Add JavaDoc for methods & class.
    - Use Selenium 2.30+ compatible imports.
    - Use meaningful method names.
    - Do NOT include explanations or test code.

    Context:
    DOM:
    \`\`\`html
    \${domContent}
    \`\`\`

    Example:
    \`\`\`java
    package com.testleaf.pages;

    /**
     * Page Object for Component Page
     */
    public class ComponentPage {
        // Add methods as per the DOM
    }
    \`\`\`

    Persona:
    - Audience: Automation engineer focusing on maintainable POM structure.

    Output Format:
    - A single Java class inside a \`\`\`java\`\`\` block.

    Tone:
    - Clean, maintainable, enterprise-ready.
  `,

  /**
   * Cucumber Feature File Only Prompt
   */
  CUCUMBER_ONLY: `
    Instructions:
    - Generate ONLY a Cucumber (.feature) file.
    - Use Scenario Outline with Examples table.
    - Make sure every step is relevant to the provided DOM.
    - Do not combine multiple actions into one step.
    - Use South India realistic dataset (names, addresses, pin codes, mobile numbers).
    - Use dropdown values only from provided DOM.
    - Generate multiple scenarios if applicable.

    Context:
    DOM:
    \`\`\`html
    \${domContent}
    \`\`\`

    Example:
    \`\`\`gherkin
    Feature: Login to OpenTaps

    Scenario Outline: Successful login with valid credentials
      Given I open the login page
      When I type "<username>" into the Username field
      And I type "<password>" into the Password field
      And I click the Login button
      Then I should be logged in successfully

    Examples:
      | username   | password  |
      | "testuser" | "testpass"|
      | "admin"    | "admin123"|
    \`\`\`

    Persona:
    - Audience: BDD testers who only need feature files.

    Output Format:
    - Only valid Gherkin in a \`\`\`gherkin\`\`\` block.

    Tone:
    - Clear, structured, executable.
  `,

  /**
   * Cucumber with Step Definitions
   */
  CUCUMBER_WITH_SELENIUM_JAVA_STEPS: `
    Instructions:
    - Generate BOTH:
      1. A Cucumber .feature file.
      2. A Java step definition class for selenium.
    - Do NOT include Page Object code.
    - Step defs must include WebDriver setup, explicit waits, and actual Selenium code.
    - Use Scenario Outline with Examples table (South India realistic data).

    Context:
    DOM:
    \`\`\`html
    \${domContent}
    \`\`\`
    URL: \${pageUrl}

    Example:
    \`\`\`gherkin
    Feature: Login to OpenTaps

    Scenario Outline: Successful login with valid credentials
      Given I open the login page
      When I type "<username>" into the Username field
      And I type "<password>" into the Password field
      And I click the Login button
      Then I should be logged in successfully

    Examples:
      | username   | password  |
\      | "admin"    | "admin123"|
    \`\`\`

    \`\`\`java
    package com.leaftaps.stepdefs;

    import io.cucumber.java.en.*;
    import org.openqa.selenium.*;
    import org.openqa.selenium.chrome.ChromeDriver;
    import org.openqa.selenium.support.ui.*;

    public class LoginStepDefinitions {
        private WebDriver driver;
        private WebDriverWait wait;

        @io.cucumber.java.Before
        public void setUp() {
            driver = new ChromeDriver();
            wait = new WebDriverWait(driver, Duration.ofSeconds(10));
            driver.manage().window().maximize();
        }

        @io.cucumber.java.After
        public void tearDown() {
            if (driver != null) driver.quit();
        }

        @Given("I open the login page")
        public void openLoginPage() {
            driver.get("\${pageUrl}");
        }

        @When("I type {string} into the Username field")
        public void enterUsername(String username) {
            WebElement el = wait.until(ExpectedConditions.elementToBeClickable(By.id("username")));
            el.sendKeys(username);
        }

        @When("I type {string} into the Password field")
        public void enterPassword(String password) {
            WebElement el = wait.until(ExpectedConditions.elementToBeClickable(By.id("password")));
            el.sendKeys(password);
        }

        @When("I click the Login button")
        public void clickLogin() {
            driver.findElement(By.xpath("//button[contains(text(),'Login')]")).click();
        }

        @Then("I should be logged in successfully")
        public void verifyLogin() {
            WebElement success = wait.until(ExpectedConditions.visibilityOfElementLocated(By.className("success")));
            assert success.isDisplayed();
        }
    }
    \`\`\`

    Persona:
    - Audience: QA engineers working with Cucumber & Selenium.

    Output Format:
    - Gherkin in \`\`\`gherkin\`\`\` block + Java code in \`\`\`java\`\`\` block.

    Tone:
    - Professional, executable, structured.
  `,

  /**
   * Playwright TypeScript Page Object Only
   */
  PLAYWRIGHT_TYPESCRIPT_PAGE_ONLY: `
    Instructions:
    - Generate ONLY a Playwright TypeScript Page Object class (no test code).
    - Use Playwright best practices with TypeScript.
    - Add JSDoc comments for class & methods.
    - Use meaningful method names for page interactions.
    - Do NOT include explanations or test code.

    Context:
    DOM:
    \`\`\`html
    \${domContent}
    \`\`\`

    Example:
    \`\`\`ts
    import { Page } from '@playwright/test';

    /**
     * Page Object for Component Page
     */
    export class ComponentPage {
        readonly page: Page;

        constructor(page: Page) {
            this.page = page;
        }

        /**
         * Click the submit button
         */
        async clickSubmit(): Promise<void> {
            await this.page.click('button[type="submit"]');
        }
    }
    \`\`\`

    Persona:
    - Audience: Test automation engineers using Playwright with TypeScript.

    Output Format:
    - A single TypeScript class inside a \`\`\`ts\`\`\` block.

    Tone:
    - Clean, maintainable, production-ready.
  `,

  /**
   * Playwright TypeScript with Cucumber Feature & Step  Definitions
   */
  PLAYWRIGHT_TYPESCRIPT_WITH_STEPS: `
    Instructions:
    - Generate BOTH:
      1. A Cucumber .feature file.
      2. A TypeScript step definition class for Playwright.
    - Do NOT include Page Object code.
    - Step defs must include Page fixture setup, waits, and actual Playwright code.
    - Use Scenario Outline with Examples table (South India realistic data).
    - Use @playwright/test for test setup/teardown.

    Context:
    DOM:
    \`\`\`html
    \${domContent}
    \`\`\`
    URL: \${pageUrl}

    Example:
    \`\`\`gherkin
    Feature: Login to OpenTaps

    Scenario Outline: Successful login with valid credentials
      Given I open the login page
      When I type "<username>" into the Username field
      And I type "<password>" into the Password field
      And I click the Login button
      Then I should be logged in successfully

    Examples:
      | username   | password  |
      | "admin"    | "admin123"|
    \`\`\`

    \`\`\`ts
    import { Given, When, Then, Before, After } from '@cucumber/cucumber';
    import { Browser, BrowserContext, Page, chromium } from 'playwright';

    let browser: Browser;
    let context: BrowserContext;
    let page: Page;

    Before(async function() {
        browser = await chromium.launch();
        context = await browser.createContext();
        page = await context.newPage();
    });

    After(async function() {
        await context.close();
        await browser.close();
    });

    Given('I open the login page', async function() {
        await page.goto('\${pageUrl}');
    });

    When('I type {string} into the Username field', async function(username: string) {
        await page.fill('#username', username);
    });

    When('I type {string} into the Password field', async function(password: string) {
        await page.fill('#password', password);
    });

    When('I click the Login button', async function() {
        await page.click("button:has-text('Login')");
    });

    Then('I should be logged in successfully', async function() {
        await page.waitForSelector('.success', { timeout: 10000 });
    });
    \`\`\`

    Persona:
    - Audience: QA engineers working with Playwright & Cucumber in TypeScript.

    Output Format:
    - Gherkin in \`\`\`gherkin\`\`\` block + TypeScript code in \`\`\`ts\`\`\` block.

    Tone:
    - Professional, executable, typed, structured.
  `,

  /**
   * Cucumber with Playwright TypeScript Step Definitions
   */
  CUCUMBER_WITH_PLAYWRIGHT_TS_STEPS: `
    Instructions:
    - Generate BOTH:
      1. A Cucumber .feature file with scenarios.
      2. A TypeScript step definition file for Playwright.
    - Do NOT include Page Object code.
    - Every step must have actual Playwright code (waitFor, fill, click, etc.).
    - Use Scenario Outline with Examples table.
    - Ensure proper TypeScript types and async/await patterns.
    - Use @cucumber/cucumber for step definitions.

    Context:
    DOM:
    \`\`\`html
    \${domContent}
    \`\`\`
    URL: \${pageUrl}

    Example:
    \`\`\`gherkin
    Feature: Login Automation

    Scenario Outline: User can login with valid credentials
      Given I navigate to the application
      When I enter "<email>" in email field
      And I enter "<password>" in password field
      And I click login button
      Then I should see the dashboard

    Examples:
      | email                | password   |
      | "test@example.com"   | "Test123!" |
      | "admin@example.com"  | "Admin123!"|
    \`\`\`

    \`\`\`ts
    import { Given, When, Then, Before, After } from '@cucumber/cucumber';
    import { Browser, BrowserContext, Page, chromium } from 'playwright';

    interface TestContext {
        browser: Browser;
        context: BrowserContext;
        page: Page;
    }

    const context: TestContext = {} as TestContext;

    Before(async function() {
        context.browser = await chromium.launch();
        context.context = await context.browser.createContext();
        context.page = await context.context.newPage();
    });

    After(async function() {
        await context.context.close();
        await context.browser.close();
    });

    Given('I navigate to the application', async function() {
        await context.page.goto('\${pageUrl}');
    });

    When('I enter {string} in email field', async function(email: string) {
        await context.page.fill('[type="email"]', email);
    });

    When('I enter {string} in password field', async function(password: string) {
        await context.page.fill('[type="password"]', password);
    });

    When('I click login button', async function() {
        await context.page.click('button[type="submit"]');
    });

    Then('I should see the dashboard', async function() {
        await context.page.waitForURL('**/dashboard', { timeout: 10000 });
    });
    \`\`\`

    Persona:
    - Audience: QA engineers implementing BDD with Playwright & TypeScript.

    Output Format:
    - Gherkin in \`\`\`gherkin\`\`\` block + TypeScript in \`\`\`ts\`\`\` block.

    Tone:
    - Practical, strongly typed, executable, maintainable.
  `
};

/**
 * Helper function to escape code blocks in prompts
 */
function escapeCodeBlocks(text) {
  return text.replace(/```/g, '\\`\\`\\`');
}

/**
 * Function to fill template variables in a prompt
 */
export function getPrompt(promptKey, variables = {}) {
  let prompt = DEFAULT_PROMPTS[promptKey];
  if (!prompt) {
    throw new Error(`Prompt not found: ${promptKey}`);
  }

  Object.entries(variables).forEach(([k, v]) => {
    const regex = new RegExp(`\\$\\{${k}\\}`, 'g');
    prompt = prompt.replace(regex, v);
  });

  return prompt.trim();
}

export const CODE_GENERATOR_TYPES = {
  SELENIUM_JAVA_PAGE_ONLY: 'Selenium-Java-Page-Only',
  CUCUMBER_ONLY: 'Cucumber-Only',
  CUCUMBER_WITH_SELENIUM_JAVA_STEPS: 'Cucumber-With-Selenium-Java-Steps',
  PLAYWRIGHT_TYPESCRIPT_PAGE_ONLY: 'Playwright-TypeScript-Page-Only',
  PLAYWRIGHT_TYPESCRIPT_WITH_STEPS: 'Playwright-TypeScript-With-Steps',
  CUCUMBER_WITH_PLAYWRIGHT_TS_STEPS: 'Cucumber-With-Playwright-TS-Steps',
};
