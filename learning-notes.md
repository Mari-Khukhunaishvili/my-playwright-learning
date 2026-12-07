# Project File Quiz Notes

## node_modules/
Contains installed third-party libraries used by the project.

☑️ Do not edit

## tests/
Contains test files that check application behavior using Playwright.

☑️ This is where you work

## example.spec.ts
A sample Playwright test file demonstrating how tests are written and executed.

☑️ You will edit or replace this

## .gitignore
Specifies files and folders that Git should ignore (like node_modules).

☑️ You may edit

## package-lock.json
Locks exact versions of installed dependencies for consistency.

☑️ Do not edit manually

## package.json
Defines project metadata, dependencies, and scripts.

☑️ You may edit (add scripts/packages)

### <u>Week 2</u> exercise - package.json
devDependencies:
- @playwright/test: ^1.59.1
- @types/node: ^25.6.0

Meaning: 
These are development tools.

@playwright/test - used for writing and running tests

@types/node - helps TypeScript understand Node.js environment

## playwright.config.ts
Configures Playwright settings like browsers, timeouts, and base URL.

☑️ You edit this when setting up the framework

## playwright-report/
The HTML report from the last test run. Created automatically.

☑️ Do not edit

## test-results/
Screenshots, videos and traces from failed tests. Created automatically.

☑️ Do not edit

## README.md
My project description: the plan and test cases for my SauceDemo final project. GitHub shows it on the repo's main page.

☑️ You may edit

## test-data.ts
My TypeScript practice file: sample login data and a helper function. Not used by real tests yet.

☑️ You may edit

## playground.ts
My scratch file for Week 2 TypeScript exercises (types, type errors, test data). Not a real test.

☑️ You may edit

# Week 3 – Locators

## getByTestId and testIdAttribute
- `testIdAttribute: 'data-test'` in playwright.config.ts tells Playwright
  where test ids live on SauceDemo.
- So `getByTestId('login-button')` = CSS `[data-test="login-button"]`.
- Prefer getByTestId in real tests (shorter, cleaner).

## Nested test.describe and beforeEach
- describe = a group (like a folder); describes can be nested.
- A beforeEach runs only for tests inside its own describe.
- Use separate groups when tests need different starting points
  (e.g. logged out vs logged in).