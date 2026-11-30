# UI Automation

## Overview

UI automation validates the main DemoBlaze user workflows with Selenium IDE and Playwright. Selenium IDE provides recorded browser scenarios, while Playwright provides a structured JavaScript automation framework.

## Scope

- Homepage loading and navigation
- User registration
- User login and logout
- Product categories and product details
- Shopping cart management
- Cart total calculation
- Checkout and order placement
- Contact form
- About Us modal

## Testing Approach

- Recorded Selenium IDE scenarios
- Playwright test specifications
- Positive and negative testing
- Automated assertions
- Browser dialog handling
- Page Object Model design
- Cross-browser execution

## Selenium IDE

The Selenium IDE project demonstrates browser automation fundamentals through recorded workflows.

| Document | Location |
|---|---|
| Selenium IDE project | [Selenium IDE/DemoBlaze_PortfolioProject.side](Selenium%20IDE/DemoBlaze_PortfolioProject.side) |

## Playwright

The Playwright framework extends the recorded workflows into reusable, maintainable test scenarios.

### Framework Structure

| Component | Location |
|---|---|
| Test specifications | [Playwright/tests/](Playwright/tests/) |
| Page objects | [Playwright/pages/](Playwright/pages/) |
| Playwright configuration | [Playwright/playwright.config.js](Playwright/playwright.config.js) |
| Package configuration | [Playwright/package.json](Playwright/package.json) |

### Test Coverage

- Homepage verification
- Login and signup
- Product catalog and categories
- Product details
- Adding and removing cart items
- Cart total calculation
- Checkout and order placement
- Contact form and modal dialogs

### Execution Results

- 20 test scenarios
- 3 browser engines: Chromium, Firefox, and WebKit
- 60 successful test executions
- 0 failed tests in the latest full-suite run

## Running the Tests

```powershell
cd UIAutomation/Playwright
npm ci
npx playwright install --with-deps
npx playwright test --workers=1
```

The HTML report is generated in `Playwright/playwright-report/`.

## Tools

- Selenium IDE
- Playwright Test
- JavaScript
- Chromium, Firefox, and WebKit

---

[Back to the main README](../README.md)
