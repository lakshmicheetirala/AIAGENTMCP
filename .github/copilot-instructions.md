# AI Agent MCP - Copilot Instructions

This Playwright testing project is designed for browser automation and end-to-end testing of the AI Agent MCP system.

## Project Guidelines

### Structure
- `tests/` - All test specifications and suites
- `src/` - Utility functions and page objects
- `playwright.config.ts` - Test configuration
- `.env.example` - Environment variables template

### Development Workflow

1. **Writing Tests**: Create `.spec.ts` files in the `tests/` directory
2. **Running Tests**: Use `npm test` to execute
3. **Debugging**: Use `npm run test:debug` or `npm run test:ui`
4. **Generating Tests**: Use `npm run codegen` to record tests

### Key Commands

- `npm install` - Install dependencies
- `npm test` - Run all tests
- `npm run test:headed` - Run tests in headed mode
- `npm run test:ui` - Interactive UI mode
- `npm run test:report` - View HTML report

### Configuration

Update `playwright.config.ts` to:
- Change browser configurations
- Modify test timeouts
- Add custom reporters
- Configure retries and workers

## Copilot Preferences

When working on this project, follow these patterns:
- Use TypeScript for all test files
- Follow Playwright best practices
- Organize tests with `test.describe()` blocks
- Use meaningful test names
- Add comments for complex test logic
