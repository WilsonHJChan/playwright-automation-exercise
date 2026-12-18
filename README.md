# Playwright Automation Exercise

An end-to-end UI automation project built with **Playwright** and **JavaScript**. This project follows the **Page Object Model (POM)** design pattern to create reusable and maintainable UI tests for the Automation Exercise demo website.

## Features

- User login automation
- User signup automation
- Add products to the shopping cart
- Remove products from the shopping cart
- Data-driven shopping cart tests
- Page Object Model (POM) architecture
- Dynamic email generation for repeatable signup tests
- Assertions using Playwright's built-in `expect` API
- Environment variables for test credentials
- GitHub Actions CI pipeline

## Tech Stack

- JavaScript
- Playwright
- Node.js
- GitHub Actions

## Project Structure

```text
playwright-automation-exercise/
│
├── data/
│   └── products.js
│
├── pages/
│   ├── AccountCreationPage.js
│   ├── CartPage.js
│   ├── LoginPage.js
│   ├── ProductsPage.js
│   └── SignupPage.js
│
├── tests/
│   ├── cart.spec.js
│   ├── login.spec.js
│   └── signup.spec.js
│
├── .github/
│   └── workflows/
│       └── playwright.yml
│
├── .env.example
├── playwright.config.js
├── package.json
└── README.md
```

## Installation

Clone the repository:

```bash
git clone https://github.com/WilsonHJChan/playwright-automation-exercise.git
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

## Run Tests

Run the full test suite:

```bash
npx playwright test
```

Run a specific test:

```bash
npx playwright test tests/cart.spec.js
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

## Design Highlights

- Page Object Model (POM) for reusable page interactions
- Data-driven testing using shared product data
- Environment variables for secure credential management
- Parallel execution configurable through Playwright
- Automated test execution with GitHub Actions

## Future Improvements

- Expand checkout flow automation
- Add product search tests
- Add quantity update and cart validation tests
- Generate and publish Playwright HTML reports in GitHub Actions