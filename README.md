# AI Agent MCP - Playwright Testing Framework

A modern Playwright testing framework configured with TypeScript for automation testing of the AI Agent MCP project.

## 📋 Features

- **Playwright Test** - Modern browser automation framework
- **TypeScript** - Full TypeScript support for better code quality
- **Multi-browser Testing** - Test across Chromium, Firefox, and WebKit
- **Mobile Testing** - Test mobile viewports
- **HTML Reports** - Detailed test reports with screenshots and videos
- **Parallel Execution** - Run tests in parallel for faster feedback

## 🚀 Quick Start

### Prerequisites

- Node.js 16+ 
- npm or yarn

### Installation

```bash
npm install
```

### Running Tests

```bash
# Run all tests
npm test

# Run tests in headed mode (see browser)
npm run test:headed

# Run tests in debug mode
npm run test:debug

# Run tests in UI mode
npm run test:ui

# View test report
npm run test:report
```

### Code Generation

Generate test code by recording your actions:

```bash
npm run codegen
```

## 📁 Project Structure

```
.
├── tests/                    # Test files
│   ├── example.spec.ts      # Example test suite
│   └── navigation.spec.ts   # Navigation test suite
├── src/                      # Source files
├── playwright.config.ts     # Playwright configuration
├── tsconfig.json            # TypeScript configuration
├── package.json             # Dependencies and scripts
└── README.md                # This file
```

## ⚙️ Configuration

The `playwright.config.ts` file contains the main configuration:

- **testDir**: Location of test files (./tests)
- **use**: Default browser options and base URL
- **projects**: Multi-browser and mobile device configurations
- **reporter**: HTML report generation
- **retries**: Automatic retry on failure (2 retries in CI)

To use a specific base URL, update the `baseURL` in the config or set environment variables.

## 🧪 Writing Tests

Example test structure:

```typescript
import { test, expect } from '@playwright/test';

test('example test', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page).toHaveTitle('Example');
});
```

## 📊 Test Reports

After running tests, view the HTML report:

```bash
npm run test:report
```

The report includes:
- Test execution details
- Failure information with screenshots
- Video recordings (if enabled)
- Trace files for debugging

## 🛠️ Debugging

### Using the Inspector

```bash
npm run test:debug
```

### Using the UI Mode

```bash
npm run test:ui
```

### Using VS Code Debugger

Add a `.vscode/launch.json` configuration to debug tests in VS Code.

## 📝 Best Practices

1. **Organize tests** - Group related tests using `test.describe()`
2. **Use fixtures** - Leverage Playwright fixtures for setup/teardown
3. **Wait for elements** - Use proper waits and assertions
4. **Test isolation** - Keep tests independent
5. **Use page objects** - Consider using page object model for complex tests

## 🔗 Resources

- [Playwright Documentation](https://playwright.dev)
- [Playwright Inspector](https://playwright.dev/docs/inspector)
- [Playwright Test Configuration](https://playwright.dev/docs/test-configuration)

## 📄 License

MIT
