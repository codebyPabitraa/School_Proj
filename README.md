# School Salary Management System

A complete, frontend-only salary calculation and record-keeping application built for schools. All data is stored locally in the browser via `localStorage` — there is no backend or server required.

## Tech Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4 + shadcn-style UI components (Radix primitives)
- React Hook Form + Zod for form state & validation
- TanStack Table for the salary register (sorting, filtering, pagination)
- FileSaver.js, `xlsx`, and PapaParse for CSV/Excel export
- Lucide React icons

## Features

- Employee salary form with live salary preview and full validation
- Salary calculation engine implementing the school's increment/DA/HRA rules
- Sortable, filterable, paginated salary register with global name search
- Edit, duplicate, and delete (with confirmation) actions per record
- Export to CSV, export to Excel, and copy table to clipboard
- Dashboard summary cards: total employees, total salary bill, average salary, highest salary
- Dark mode toggle, responsive layout, sticky table header, toast notifications
- Automatic persistence to `localStorage` — records survive page reloads

## Salary Calculation Rules

1. **Annual increment (optional):** if enabled, `newBasic = basicPay * 1.03`; otherwise `newBasic = basicPay`.
2. **Long-service increment:** for every year of service beyond 18, an additional compounded 3% is applied:
   `finalBasic = newBasic * (1.03 ** extraYears)` where `extraYears = yearsOfService - 18` (only when `yearsOfService > 18`).
3. **DA Amount:** `finalBasic * (daPercentage / 100)`
4. **HRA Amount:** `finalBasic * (hraPercentage / 100)`
5. **Gross Salary:** `finalBasic + daAmount + hraAmount`

See `src/utils/salaryCalculator.ts` for the implementation.

## Getting Started

```bash
npm install
npm run dev
```

The app will be available at `http://localhost:5173`.

## Build

```bash
npm run build
npm run preview
```

## Deploying to GitHub Pages

This repo includes a GitHub Actions workflow (`.github/workflows/deploy.yml`) that builds and publishes the `dist/` folder automatically on every push to `main`.

1. Push this repository to GitHub.
2. In your repository settings, go to **Pages** and set the source to **GitHub Actions**.
3. Push to `main` — the workflow will build and deploy automatically.

Alternatively, you can deploy manually using the `gh-pages` package:

```bash
npm run deploy
```

This builds the app and pushes the `dist/` folder to a `gh-pages` branch. Make sure to set the repository's Pages source to the `gh-pages` branch if you use this method.

> The Vite config uses `base: "./"` so the build works correctly regardless of the repository name or subpath it's hosted under.

## Project Structure

```
src/
  components/
    ui/          Reusable shadcn-style primitives (Button, Card, Dialog, ...)
    layout/      App header
    dashboard/   Dashboard summary cards
    employee/    Employee form, salary table, export toolbar, dialogs
  pages/         DashboardPage (composes everything together)
  hooks/         useSalaryRecords, useTheme, useToast
  lib/           cn() utility, Zod validation schemas
  utils/         Salary calculation engine, export utilities
  services/      localStorage persistence services
  types/         Shared TypeScript interfaces
```

## Data Persistence

All salary records are stored under the `school-salary-records` key in `localStorage`, and the dark mode preference under `school-salary-theme`. Clearing your browser's site data will remove all saved records.
