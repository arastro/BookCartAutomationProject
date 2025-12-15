# BookCart Automation Project

E2E automation framework for the [BookCart](https://bookcart.azurewebsites.net/) application built with **Playwright** and **TypeScript**, implementing the **Page Object Model (POM)** pattern with multi-environment support.

## 🎯 Features

- ✅ **Playwright + TypeScript** - Modern testing framework
- ✅ **Page Object Model (POM)** - Scalable and maintainable architecture
- ✅ **Tagged Execution** - Run tests by category (`@ui`, `@api`, `@smoke`, `@integration`, `@regression`)
- ✅ **Multi-Environment** - Support for QA and Production
- ✅ **Reusable Fixtures** - Shared helpers and utilities
- ✅ **Backend Validation** - E2E tests with API validation
- ✅ **Integrated Logger** - Logging system with levels (INFO, WARN, DEBUG, ERROR)

## 📁 Project Structure

```
BookCartAutomationProject/
├── pages/              # Page Objects (POM)
├── tests/
│   ├── ui/            # UI tests
│   ├── services/      # API tests
│   └── e2e/           # End-to-end tests
├── fixtures/          # Reusable fixtures
├── utils/             # Utilities (logger, helpers)
├── test-data/         # Test data
├── .env.qa            # QA variables
└── .env.production    # Production variables
```

## 🚀 Installation and Setup

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation Steps

```bash
# 1. Install dependencies
npm install

# 2. Install Playwright browsers
npx playwright install
```

## 📊 Available Scripts

```bash
npm test                    # All tests in QA
npm run test:headed         # Visible tests
npm run test:debug          # Debug mode
npm run test:smoke          # Smoke tests
npm run test:ui             # UI tests
npm run test:api            # API tests
npm run test:integration    # Integration tests
npm run test:regression     # Regression suite
npm run test:prod           # Tests in Production
npm run test:prod:smoke     # Smoke in Production
npm run report              # View HTML report
```

## 📝 Implemented Test Cases

### UI Tests
- **TC-01**: Book search and details visualization
- **TC-02**: Category selection with no books
- **TC-03**: Minimum password length validation
- **TC-04**: Checkout prevention without authentication

### API Tests
- **TC-05**: Add book to cart (success case)
- **TC-06**: Add book with invalid bookId (negative case)

### E2E Tests
- **TC-10**: Complete purchase flow with backend validation
  - Login → Add to cart → Checkout → Validate order in API

## 🛠️ Technologies

- **Playwright** `^1.40.0` - Testing framework
- **TypeScript** `^5.3.0` - Typed language
- **tslog** `^4.10.2` - Logging system
- **dotenv** `^16.3.1` - Environment variables management
- **cross-env** `^7.0.3` - Cross-platform environment variables

## 📖 Additional Documentation

For more information about Playwright, visit: [playwright.dev](https://playwright.dev/)
