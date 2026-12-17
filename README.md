# CashPilot

CashPilot is a modern, responsive personal expense and savings manager built with HTML, CSS, and JavaScript. It stores financial data locally in the browser and does not require a backend, login, or registration.

## Website

- **Live website:** [https://ramm08.github.io/CashPilot/#dashboard](https://ramm08.github.io/CashPilot/#dashboard)

> The live website is hosted with GitHub Pages. The local URL works after starting the downloaded project with the command shown below.

## Run the website

Extract the downloaded ZIP file, open a terminal inside the project directory, and run:

```bash
python3 -m http.server 4173
```

Then visit:

```text
http://localhost:4173
```

The website can also be opened directly by double-clicking `index.html`. Running a local server is recommended for the most consistent browser behavior.

## Project files

```text
CashPilot-download/
├── index.html
├── style.css
├── script.js
└── README.md
```

- `index.html` contains the application structure and all page views.
- `style.css` contains the responsive layout, light and dark themes, and print styles.
- `script.js` contains Chart.js and all CashPilot functionality.
- `README.md` contains installation and usage instructions.

## Main features

- Monthly income and spending-limit management
- Daily spending limits
- Monthly savings targets
- Multiple income sources
- Category-wise budget allocations
- Essential and non-essential expense classification
- Strict rejection of non-essential expenses that exceed a limit
- Explicit emergency override for over-budget essential expenses
- Add, edit, delete, search, filter, and sort transactions
- Calendar-based expense history
- Savings goals without double-counting money
- Category, monthly, daily, and expense-type charts
- Financial insights calculated from recorded transactions
- Monthly reports, comparisons, CSV export, and printing
- Recurring expense reminders
- Light, dark, and system themes
- Multiple currency options
- JSON backup and restore
- Isolated demo mode
- Responsive desktop, tablet, and mobile design

## Financial calculations

```text
Monthly Balance = Monthly Income - Total Monthly Expenses
Available Spending Budget = Monthly Spending Limit - Total Monthly Expenses
Estimated Savings = Monthly Income - Total Monthly Expenses
Budget Usage (%) = Total Expenses / Monthly Spending Limit × 100
Daily Remaining Budget = Daily Spending Limit - Today's Expenses
```

Savings-goal allocations are earmarked from estimated savings. They are not added to savings, so the same money is never counted twice.

## Spending restrictions

- A warning appears when monthly spending reaches 75% of the limit.
- A strong warning appears when monthly spending reaches 90%.
- Non-essential expenses are rejected when they exceed the monthly or daily limit.
- Essential expenses that exceed a limit require an explicit emergency confirmation.
- No rejected or over-limit expense is saved silently.

## Data storage

CashPilot stores data in the browser using LocalStorage:

- `cashpilot_settings`
- `cashpilot_transactions`
- `cashpilot_budgets`
- `cashpilot_savings_goals`
- `cashpilot_income`
- `cashpilot_recurring_expenses`

Data remains available after refreshing or reopening the website in the same browser. Use **Settings → Download backup** to create a portable JSON backup.

## Browser support

Use a current version of Chrome, Edge, Firefox, or Safari. JavaScript and LocalStorage must be enabled.

## Privacy

CashPilot is local-first. Financial records remain in the browser unless the user deliberately exports a backup or report.
