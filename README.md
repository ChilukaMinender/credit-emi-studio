# Credit EMI Studio

A responsive loan EMI calculator built with React that helps users estimate monthly loan repayments, total interest, and total repayment through an interactive interface.

*Independent sample implementation for the Credit Samadhaan Frontend Developer assessment.*

## Live Demo

[Credit EMI Studio](https://credit-emi-studio.vercel.app) 

## Features

- Calculate monthly EMI using the standard reducing-balance formula.
- Display total interest and total repayment.
- Interactive sliders and numeric inputs.
- Real-time calculations when loan details change.
- Input validation with clear error messages.
- Supports zero-interest loans.
- Principal versus interest breakdown using an interactive doughnut chart.
- Reset calculator to default values.
- Responsive design for desktop, tablet, and mobile.
- Lazy-loaded chart component to reduce the initial JavaScript bundle size.

## Tech Stack

- React
- JavaScript (ES6+)
- Vite
- CSS3
- Recharts
- Lucide React

## EMI Formula

The calculator uses the standard reducing-balance EMI formula:

**EMI = P × R × (1 + R)^N / ((1 + R)^N − 1)**

Where:

- P = Principal loan amount
- R = Monthly interest rate (annual interest rate / 12 / 100)
- N = Loan tenure in months

For zero-interest loans:

**EMI = Principal / Tenure**

## Input Validation

| Input | Accepted Range |
|---|---|
| Loan Amount | ₹10,000 – ₹1,00,00,000 |
| Interest Rate | 0% – 30% |
| Loan Tenure | 1 – 360 months |

Invalid inputs are handled with appropriate validation messages.

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/ChilukaMinender/credit-emi-studio.git
```

### 2. Navigate to the project directory

```bash
cd credit-emi-studio
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates the production build |
| `npm run lint` | Checks code quality |
| `npm run preview` | Previews the production build locally |

## Project Structure

```text
credit-emi-studio/
├── public/
├── src/
│   ├── components/
│   │   ├── LoanForm.jsx
│   │   ├── EMISummary.jsx
│   │   └── LoanBreakdown.jsx
│   ├── utils/
│   │   └── emiCalculator.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## Testing

The calculator was manually tested with the following scenarios:

- Standard interest calculations.
- Zero-interest calculations.
- Invalid loan amounts.
- Interest rates outside the accepted range.
- Invalid loan tenure.
- Reset functionality.

**Code Quality:** ESLint checks pass without errors.

**Production Build:** Successfully generated using `npm run build`.

## Disclaimer

This calculator provides estimated loan repayment figures for educational and financial planning purposes. Actual loan terms, fees, interest calculations, and repayment amounts may vary depending on the lender.