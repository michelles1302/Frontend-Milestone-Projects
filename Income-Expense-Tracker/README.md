# PocketTrack — Income & Expense Tracker

A responsive, browser-based personal finance tracker built with **HTML5, CSS3 and vanilla JavaScript (ES6+)**. Add income and expenses, see your balance update instantly, filter activity, and keep your data between visits.

## Features

### Core requirements
- Add transactions with description, amount, type, category and date.
- Summary cards for total income, total expenses and available balance.
- Visually distinct income and expense entries.
- Delete transactions; totals update immediately.
- Form validation with field-level error messages.
- Friendly empty states for a new account and for empty filter results.
- `localStorage` persistence.

### Bonus features
- Light/dark theme toggle (preference is saved).
- Filter transactions by all, income or expenses.
- Export transactions to CSV.
- INR currency formatting using `Intl.NumberFormat`.

## Project structure

```text
income-expense-tracker/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a modern browser.
3. Add a transaction using the form.

No package installation, build step or backend is required. For a local development server, you can use the VS Code **Live Server** extension.

## Data and privacy

Transactions and the theme preference are stored in the browser's `localStorage` on the current device/browser. Clearing browser site data will remove saved transactions. This project does not send transaction data to a server.

## Responsive design

The layout uses CSS Grid and Flexbox, with breakpoints for desktop, tablet and mobile widths. Form controls are labelled, focus states are visible, and status messages use accessible live regions.

## Git and GitHub

Example commands:

```bash
git init
git add .
git commit -m "Build responsive PocketTrack income and expense tracker"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/income-expense-tracker.git
git push -u origin main
```

Make additional commits as you build and test features, for example:
- `Add transaction form and validation`
- `Build responsive dashboard layout`
- `Implement localStorage and transaction filtering`
- `Add CSV export and theme toggle`

## Deployment

You can deploy this static project with GitHub Pages:

1. Push the project to a GitHub repository.
2. Open **Settings → Pages** in the repository.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select `main` and `/ (root)`, then save.
5. Wait for GitHub Pages to publish the site and open the URL shown in the Pages section.

## AI assistance disclosure

AI assistance was used to help scaffold the initial HTML, CSS and JavaScript, suggest responsive styling, and review implementation details. The project owner should read, test and understand the code, make any required changes, and be prepared to explain the implementation during the project viva.

## Suggested viva preparation

Be ready to explain:
- Why `defer` is used when loading `script.js`.
- How `addEventListener` handles form submission and filtering.
- How `reduce()` calculates income and expense totals.
- Why `localStorage` is wrapped in `try/catch`.
- How DOM nodes are created safely with `textContent`.
- How CSS Grid, Flexbox and media queries create the responsive layout.
- How CSV values are escaped before export.
