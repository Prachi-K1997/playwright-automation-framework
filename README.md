# Eminexa Playwright Automation Framework

**End-to-end test automation for [eminexa.com.au](https://www.eminexa.com.au)** — a maintainable, cross-browser framework built with Playwright and TypeScript using the Page Object Model (POM). Designed for reliability, readability, and CI/CD integration.

---

## Tech Stack

| Technology | Purpose |
|------------|---------|
| **Playwright** | Browser automation and E2E testing |
| **TypeScript** | Type-safe test and page code |
| **Node.js** | Runtime (v18+) |
| **npm** | Package and dependency management |

---

## Framework Architecture

The project follows the **Page Object Model (POM)** to separate test logic from page structure:

- **Base Page** — Shared behaviour (navigation, base URL, wait helpers) used by all page objects.
- **Page Objects** — Each major screen (Home, Contact, Services, About) has a class exposing locators and actions. Tests interact only with these objects, not raw selectors.
- **Specs** — Test files import page objects, call methods, and assert outcomes. This keeps specs short and stable when the UI changes.
- **Config** — Environment and runtime settings in `config/env.config.ts`; Playwright reads `baseURL`, `retries`, `workers` from config. Constants (PAGES, TIMEOUTS, EXPECTED) live in `utils/constants.ts`.
- **Base test setup** — Custom Playwright fixtures in `fixtures/base.fixture.ts` inject page objects (`homePage`, `contactPage`, etc.) into tests so specs stay DRY and consistent.
- **Fixtures** — Reusable test data in `fixtures/test-data.ts`; base test fixtures in `fixtures/base.fixture.ts`.
- **Utils** — Helpers (e.g. `getAbsoluteUrl`, `delay`) in `utils/helpers.ts`; barrel export in `utils/index.ts`.

Tests run in parallel by default, with optional retries and HTML reports. Multiple **projects** (Chromium, Firefox, WebKit, mobile viewport) are defined in the config for cross-browser and responsive coverage.

---

## Folder Structure

```
eminexa-playwright/
├── .github/
│   └── workflows/
│       └── playwright.yml    # GitHub Actions CI workflow
├── config/
│   ├── env.config.ts        # Environment: baseUrl, isCi, retries, workers
│   └── index.ts             # Config barrel export
├── fixtures/
│   ├── base.fixture.ts      # Custom test fixtures (page object injection)
│   └── test-data.ts         # Test data (e.g. valid/invalid contact form)
├── pages/
│   ├── BasePage.ts          # Base class: goto(), baseURL, wait helpers
│   ├── HomePage.ts          # Home: hero, services, CTAs, Why Choose Eminexa
│   ├── ContactPage.ts       # Contact: form fields, submit, validation
│   ├── ServicesPage.ts      # Services page
│   └── AboutPage.ts         # About page
├── tests/
│   ├── homepage.spec.ts     # Smoke & critical path (scenarios 1–4)
│   ├── navigation.spec.ts   # Nav links & CTAs (5–9)
│   ├── content.spec.ts      # Content & UX (10–12)
│   ├── contact.spec.ts      # Contact page & form (13–16)
│   └── cross-browser.spec.ts # Cross-browser & mobile (17–18)
├── utils/
│   ├── constants.ts         # PAGES, TIMEOUTS, VIEWPORT, EXPECTED
│   ├── helpers.ts            # Reusable helpers (getAbsoluteUrl, delay, etc.)
│   └── index.ts             # Utils barrel export
├── .env.example             # Environment template (copy to .env)
├── playwright.config.ts     # Playwright config (uses config/env)
├── tsconfig.json            # Path aliases: @pages, @utils, @fixtures, @config
├── package.json
└── README.md
```

Generated at runtime (not committed):

- `playwright-report/` — HTML report
- `test-results/` — Screenshots, traces, videos (on failure/retry)

---

## Prerequisites

- **Node.js** 18 or higher  
- **npm** (or yarn)

---

## Installation

1. **Clone the repository** (or download the project).

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Install Playwright browsers** (Chromium, Firefox, WebKit):

   ```bash
   npx playwright install
   ```

4. **(Optional)** Copy `.env.example` to `.env` and set `BASE_URL` if you need a different base URL. Default is `https://www.eminexa.com.au`.

---

## Running Tests

| Command | Description |
|---------|-------------|
| `npm test` | Run all tests across all configured projects (Chromium, Firefox, WebKit, mobile). |
| `npm run test:chromium` | Run tests only in Chromium. |
| `npm run test:ui` | Open Playwright UI mode for debugging and running subsets of tests. |

Examples:

```bash
npm test
npm run test:chromium
npm run test:ui
```

---

## Running Tests in Headed Mode

To see the browser window while tests run:

```bash
npm run test:headed
```

Or for a single project:

```bash
npx playwright test --headed --project=chromium
```

---

## Generating HTML Reports

1. **After a test run**, an HTML report is generated in the `playwright-report/` directory (when the HTML reporter is enabled in config).

2. **Open the last report:**

   ```bash
   npm run test:report
   ```

   Or:

   ```bash
   npx playwright show-report
   ```

The report includes status, duration, traces, and screenshots for failed tests.

---

## CI/CD Integration

The project includes **GitHub Actions** for continuous integration.

- **Workflow file:** `.github/workflows/playwright.yml`
- **Triggers:** Push and pull requests to `main` or `master`
- **Steps:** Checkout → Setup Node.js (v20) → `npm ci` → Install Playwright browsers (`npx playwright install --with-deps`) → Run tests with `CI=true`
- **Artifacts:**  
  - **playwright-report** — Uploaded after every run (retention 7 days).  
  - **test-results** — Uploaded on failure (retention 7 days) for traces and screenshots.

**If you are adding CI from scratch**, create `.github/workflows/playwright.yml` with the same steps above. Ensure the job runs on `ubuntu-latest` and uses `npx playwright install --with-deps` so browser binaries are available. Set `CI=true` when running tests so config options like retries apply.

---

## Test Coverage Summary

| Area | Scenarios |
|------|-----------|
| **Smoke** | Homepage load, title, hero heading, service cards, Get Started CTA |
| **Navigation** | Header/footer links, Explore All Services, Learn More About Us, Get Started / Get in Touch, browser back/forward |
| **Content** | “Why Choose Eminexa” section, image `src` validity, key links not broken |
| **Contact** | Page load, form presence, required-field and email validation, success/intercept handling |
| **Cross-browser** | Smoke on Chromium/Firefox/WebKit; hero and CTAs on mobile viewport (375×667) |

---

## Future Improvements

- **Accessibility:** Integrate `@axe-core/playwright` and assert no critical a11y violations on key pages.
- **Performance:** Add assertions for LCP or load timing (e.g. after `waitForLoadState`) on homepage.
- **Visual regression:** Add a tool (e.g. Percy, Applitools) for screenshot diffing.
- **API / contract tests:** Cover any public APIs or form submission endpoints with separate specs.
- **Tags and parallelisation:** Use `@smoke` / `@regression` tags and run smoke in CI first, then full suite.
- **Docker:** Provide a Dockerfile or use `mcr.microsoft.com/playwright` for consistent CI and local runs.

---

## Author

**QA Automation Engineer**  
*Playwright · TypeScript · Page Object Model · CI/CD*

For questions or suggestions, open an issue or reach out via the repository.
