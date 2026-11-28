# DemoBlaze-QA-Portfolio

## Overview

This repository showcases an end-to-end QA project built around the DemoBlaze e-commerce application.

The goal of the project is to demonstrate practical software testing skills across multiple testing layers, including:

* Manual Testing
* API Testing (Postman)
* API Automation
* UI Automation (Selenium IDE)
* UI Automation (Playwright)
* Performance Testing (k6 / JMeter)
* CI/CD Integration (GitHub Actions)

The project follows a typical QA workflow, beginning with test planning and manual testing, followed by API testing, UI automation, performance testing, and CI/CD integration.

---

## Project Structure

DemoBlaze-QA-Portfolio/
│
├── README.md
│
├── docs/
│   ├── TestPlan/
│   ├── TestCases/
│   ├── BugReports/
│   └── Reports/
│
├── api/
│
├── UIAutomation/
│   ├── Selenium IDE/
│   │
│   └── Playwright/
│       ├── tests/
│       ├── pages/
│       ├── fixtures/
│       ├── utils/
│       ├── playwright.config.js
│       └── README.md
│
├── APIAutomation/
│   └── CSharp/
│
├── performance/
│   └── k6/
│
└── ci-cd/
    └── GitHubActions/
---

## Manual Testing Coverage

The following modules were manually tested and documented:

* User Registration
* User Login
* Product Catalog
* Shopping Cart
* Checkout Process
* Order History

Deliverables include:

* Test Plan
* Test Cases
* Bug Reports
* Enhancement Requests

Supporting documentation and evidence are available in the docs/ directory.

---

## API Testing (Postman)

A Postman collection was created to validate the main DemoBlaze API workflows.

### Authentication

* Signup with valid credentials
* Signup with empty fields
* Login with valid credentials
* Login with invalid password

### Cart Management

* User validation (`/check`)
* Add product to cart (`/addtocart`)
* View cart (`/viewcart`)
* Delete cart item (`/deleteitem`)
* Clear cart (`/deletecart`)

### Dynamic Data Handling

The collection uses Postman environment variables to:

* Store authentication tokens
* Store cart cookie tokens
* Generate dynamic UUID values for cart items
* Reuse product identifiers across requests

---

## API Testing Challenges & Lessons Learned

During API testing, several issues were investigated and resolved:

* Compared browser network requests with Postman requests to identify request differences.
* Resolved `415 Unsupported Media Type` errors caused by incorrect Content-Type configuration.
* Investigated DemoBlaze's `/check` endpoint and identified its role in generating cart cookie tokens.
* Implemented dynamic UUID generation for cart item creation.
* Resolved JSON variable substitution issues caused by quotation marks being stored inside Postman variables.
* Extracted cart item IDs dynamically from the View Cart response to avoid hardcoded delete requests.
* Observed non-standard REST API design patterns such as:

  * POST used for cart retrieval (`/viewcart`)
  * POST used for item deletion (`/deleteitem`)

These findings were documented as part of the learning process and troubleshooting workflow.

---

## UI Automation

UI automation is being implemented in two stages.

### Selenium IDE

The first stage focuses on recording and organizing the main user workflows to demonstrate automation fundamentals.

Current Selenium IDE coverage includes:

- User Login
- User Registration
- Product Categories
- Product Details
- Shopping Cart
- Checkout
- Homepage Verification
- Contact Form

A total of 21 UI automation scenarios have been recorded.

### Playwright

The Selenium IDE workflows were further developed into an automated UI testing framework using Playwright and JavaScript.

Framework implementation:
* JavaScript and Playwright Test
* Page Object Model (POM)
* Separate test specifications and page object classes
* Reusable page locators and methods
* Automated assertions using Playwright's expect
* Positive and negative test scenarios

* Browser dialog handling

Cross-browser execution using Chromium, Firefox, and WebKit

Test coverage:

The framework currently contains 20 UI test scenarios covering:

Homepage loading and navigation

Contact form submission

About Us modal

User registration

User login and logout

Product categories and product details

Adding and removing products from the cart

Cart total calculation

Checkout modal

Successful order placement

Cart state after purchase

Execution results:

20 test scenarios

3 browser engines

60 successful test executions

0 failed tests in the latest full-suite run

The HTML execution report is available under docs/Reports/Playwright-HTML-Report/.
---

## Tools & Technologies

* Postman
* C# / RestSharp / NUnit
* Selenium IDE
* Playwright / JavaScript
* Git & GitHub
* GitHub Actions (planned)
* JMeter / k6 (planned)
* Jira / Excel / Word
* Chrome DevTools

---

## Current Status

✅ Test Planning
✅ Manual Testing
✅ API Testing (Postman)
✅ UI Automation (Selenium IDE)
✅ UI Automation (Playwright)

🔄 Performance Testing

⏳ CI/CD Integration

--- 

## About This Project

This project was developed as part of my transition from hospitality management to software quality assurance.

While working full-time as an Assistant Bar Manager at Hotel Saratz in Switzerland and simultaneously completing QA and Test Automation training through SoftUni, I dedicated my personal time to building a practical end-to-end QA portfolio project.

The goal was not only to learn testing concepts, but to apply them in a realistic workflow covering manual testing, API testing, automation, performance testing, defect reporting, and CI/CD practices.