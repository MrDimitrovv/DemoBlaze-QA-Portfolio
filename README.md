# DemoBlaze QA Portfolio

An end-to-end QA portfolio project built around the [DemoBlaze e-commerce application](https://www.demoblaze.com/).

The repository demonstrates a practical QA workflow: test planning, manual testing, API testing, UI automation, performance testing, and CI/CD integration.

## Project Highlights

| Area | Highlights |
|---|---|
| Manual testing | Functional, negative, exploratory, usability, and basic security testing |
| API testing | Postman collection for authentication and cart workflows |
| UI automation | Selenium IDE recordings and Playwright tests using the Page Object Model |
| Performance testing | k6 smoke, load, spike, and soak test scripts |
| CI/CD | GitHub Actions for Playwright and k6 execution |

## Testing Areas

| Area | Documentation |
|---|---|
| Manual testing | [docs/README.md](docs/README.md) |
| API testing | [APITesting/README.md](APITesting/README.md) |
| UI automation | [UIAutomation/README.md](UIAutomation/README.md) |
| Performance testing | [PerformanceTesting/README.md](PerformanceTesting/README.md) |
| GitHub Actions | [.github/README.md](.github/README.md) |

## Project Structure

```text
DemoBlaze-QA-Portfolio/
├── docs/
│   ├── TestPlan/
│   ├── TestCases/
│   ├── BugReports/
│   ├── Reports/
│   └── Screenshots/
├── APITesting/
│   ├── DemoBlaze API Testing.postman_collection.json
│   ├── DemoBlaze_Variables.postman_environment.json
│   └── README.md
├── UIAutomation/
│   ├── Selenium IDE/
│   ├── Playwright/
│   │   ├── pages/
│   │   ├── tests/
│   │   ├── playwright.config.js
│   │   └── package.json
│   └── README.md
├── PerformanceTesting/
│   └── k6/
│       ├── tests/
│       └── results/
├── .github/
│   ├── workflows/
│   │   └── ci.yml
│   └── README.md
└── README.md
```

## UI Automation Results

- 20 Playwright test scenarios
- Chromium, Firefox, and WebKit execution
- Page Object Model architecture
- 60 successful cross-browser executions in the latest full-suite run
- [Playwright HTML report](docs/Reports/Playwright-HTML-Report/index.html)

## Run the Automated Tests

### Playwright

```powershell
cd UIAutomation/Playwright
npm ci
npx playwright install --with-deps
npx playwright test --workers=1
```

### k6

```powershell
cd PerformanceTesting/k6
k6 run tests/smokeTest.js
```

Additional k6 test types are documented in [PerformanceTesting/README.md](PerformanceTesting/README.md).

## CI/CD

The GitHub Actions workflow runs automatically for pushes and pull requests to `main`, and can also be started manually.

- Playwright UI tests
- k6 API smoke test
- Playwright HTML report uploaded as a workflow artifact

See [CI/CD documentation](.github/README.md) for workflow details.

## Tools and Technologies

- Postman
- Selenium IDE
- Playwright and JavaScript
- k6
- Git and GitHub
- GitHub Actions and YAML
- Microsoft Excel and Word
- Chrome and Brave DevTools

## About This Project

This project was developed as part of my transition from hospitality management to software quality assurance. It demonstrates how test planning, manual testing, API testing, automation, performance testing, documentation, and CI/CD can be used together in a realistic QA workflow.
