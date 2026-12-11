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

## Screenshots
<img width="1860" height="902" alt="Screenshot 2026-12-11 210650" src="https://github.com/user-attachments/assets/fe00646d-1c87-4642-bddb-2315f83010eb" />
<img width="1877" height="897" alt="Screenshot 2026-12-11 210802" src="https://github.com/user-attachments/assets/eead0646-f14c-4917-bf36-bfba3769e0e1" />
<img width="1866" height="896" alt="Screenshot 2026-12-11 211113" src="https://github.com/user-attachments/assets/250ac427-6133-4308-86b9-b537d06641d1" />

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

## Deployment

You can deploy this static project with GitHub Pages:

1. Push the project to a GitHub repository.
2. Open **Settings → Pages** in the repository.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select `main` and `/ (root)`, then save.
5. Wait for GitHub Pages to publish the site and open the URL shown in the Pages section.
