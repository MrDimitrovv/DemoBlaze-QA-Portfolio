# GitHub Actions CI/CD

## Overview

GitHub Actions provides automated validation for the DemoBlaze QA portfolio. The CI workflow runs the Playwright UI suite and a k6 smoke test for pushes and pull requests to the main branch.

## Workflow

| Component | Location |
|---|---|
| CI workflow | [workflows/ci.yml](workflows/ci.yml) |

## Trigger Events

The workflow runs when:

- Code is pushed to the `main` branch
- A pull request targets the `main` branch
- It is started manually with `workflow_dispatch`

## CI Jobs

### Playwright UI Tests

- Checks out the repository
- Sets up Node.js 24
- Restores dependencies from `package-lock.json`
- Installs Chromium, Firefox, and WebKit
- Runs Playwright tests with one worker
- Uploads the HTML report as a workflow artifact

### k6 API Smoke Test

- Checks out the repository
- Sets up k6
- Runs `smokeTest.js`

## Artifacts

The Playwright HTML report is uploaded after every UI test run and retained for 30 days.

Artifact name: `playwright-html-report`

## Running the Workflow Locally

```powershell
cd UIAutomation/Playwright
npm ci
npx playwright install --with-deps
npx playwright test --workers=1

cd ../../PerformanceTesting/k6
k6 run tests/smokeTest.js
```

## Tools

- GitHub Actions
- Ubuntu runner
- Node.js
- Playwright
- k6
- YAML

---

[Back to the main README](../README.md)
