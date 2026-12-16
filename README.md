# Tutors24x7 Tuition Hub – BDD UI tests

A BDD UI test automation framework for the [Tutors24x7 Tuition Hub](https://tuitionhub.tutors24x7.com) site, built with [Playwright](https://playwright.dev), [playwright-bdd](https://vitalets.github.io/playwright-bdd) and TypeScript.

Scenarios are written in Gherkin (`Given` / `When` / `Then`) in `.feature` files. playwright-bdd turns them into Playwright tests, so they run with Playwright's own runner: parallel runs, retries, HTML reports, traces and the VS Code extension all work.

## Tech stack

| Tool | Version | Purpose |
|---|---|---|
| Node.js | 20 or later (built with 26 LTS) | Runs the tests and scripts |
| Playwright Test | 1.66 | Browser automation and test runner |
| playwright-bdd | 9.2 | Runs Gherkin `.feature` files on Playwright |
| TypeScript | 7.0 | Type-checked page objects and steps |
| Google Chrome | Installed version | Browser the tests run in |
