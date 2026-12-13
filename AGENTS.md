# Repository Agent Instructions

## Purpose & Architecture
Minimal Node.js (ESM) expense tracker. Business logic lives in `src/expenseService.js`, CLI entry point in `src/index.js`, and Vitest unit tests in `tests/`.

## Safe Commands
- Install dependencies: `npm install`
- Run application: `npm start`
- Run test suite: `npm test`

## Coding Conventions & Testing
- Use ES Modules (`import`/`export`).
- Keep business logic pure and decoupled from CLI output.
- Every bug fix or refactoring must include unit tests in `tests/` and pass `npm test`.

## Forbidden Actions
- Never commit secrets, `.env` files, or real personal/financial data (`expenses.json` is gitignored).
- Never run destructive commands (`rm -rf`, `git push --force`, `git reset --hard`).
- Never install, remove, or upgrade dependencies in `package.json` without explicit human approval.
- Never execute production deployments.