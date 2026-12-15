# Playwright Automation Exercise

An end-to-end UI automation project built with Playwright and JavaScript. This project follows the Page Object Model (POM) design pattern to create reusable, maintainable UI tests for the Automation Exercise demo website.

## Features

- User login automation
- User signup automation
- Page Object Model (POM) architecture
- Dynamic email generation for repeatable signup tests
- Assertions using Playwright's built-in `expect` API

## Tech Stack

- JavaScript
- Playwright
- Node.js

## Project Structure

```
playwright-automation-exercise/
│
├── pages/
│   ├── LoginPage.js
│   ├── SignupPage.js
│   └── AccountCreationPage.js
│
├── tests/
│   ├── login.spec.js
│   └── signup.spec.js
│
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
npx playwright test tests/login.spec.js
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

## Future Improvements

- Store test data in separate data files
- Use environment variables for credentials
- Add GitHub Actions CI workflow
- Expand test coverage for shopping cart, checkout, and product search