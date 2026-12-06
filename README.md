# SpendWise — Expense Tracker (Assignment 8)

A responsive React single-page expense tracker with income and expense management, monthly summaries, category filtering, charts, CSV export, and localStorage persistence.

## Features
- Add income or expense transactions
- Delete transactions
- Monthly income, expense, and balance summary
- Search transactions and filter by category
- Pie chart: expenses by category
- Bar chart: income vs expenses
- Line chart: daily expense trend
- Export the currently visible month's filtered transactions to CSV
- Automatically save transactions in browser localStorage
- Responsive desktop and mobile layout

## Requirements
- Node.js 18 or newer
- npm

## Run locally

```bash
# 1. Extract the project ZIP and open its folder
cd expense-tracker

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

## Tech stack
- React 18
- Vite
- Chart.js + react-chartjs-2
- Lucide React icons
- CSS
- Browser localStorage

## Notes
- Currency is displayed in Indian Rupees (INR).
- Starter transactions are demo data. Delete them and add your own.
- Data is stored in the current browser on the current device. Clearing browser storage will remove it.
- CSV export respects the selected month, category filter, and search query.
