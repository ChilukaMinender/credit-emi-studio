<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0f172a,50:164e63,100:0e7490&height=190&section=header&text=CREDIT%20EMI%20STUDIO&fontSize=38&fontColor=ffffff&fontAlignY=38&desc=Understand%20your%20loan%20before%20you%20commit.&descAlignY=60&descSize=15&animation=fadeIn" width="100%" alt="Credit EMI Studio banner"/>

### A responsive loan calculator built with React

<a href="https://credit-emi-studio.vercel.app/">
  <img src="https://img.shields.io/badge/OPEN%20LIVE%20APP-0E7490?style=for-the-badge&logo=vercel&logoColor=white" alt="Open live app"/>
</a>
<a href="https://github.com/ChilukaMinender/credit-emi-studio">
  <img src="https://img.shields.io/badge/VIEW%20SOURCE-0F172A?style=for-the-badge&logo=github&logoColor=white" alt="View source"/>
</a>

<br/><br/>

<img src="https://img.shields.io/badge/React-UI-61DAFB?style=flat-square&logo=react&logoColor=black"/>
<img src="https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=flat-square&logo=javascript&logoColor=black"/>
<img src="https://img.shields.io/badge/Vite-Build-646CFF?style=flat-square&logo=vite&logoColor=white"/>
<img src="https://img.shields.io/badge/Recharts-Visualization-22A699?style=flat-square"/>
<img src="https://img.shields.io/badge/Responsive-Design-0E7490?style=flat-square"/>

</div>

---

## The idea

Loan terms can be difficult to compare when the monthly payment, interest cost, and total repayment are shown separately. **Credit EMI Studio** brings these figures together in one responsive interface.

Adjust the loan amount, annual interest rate, or tenure and see the estimated repayment update immediately.

## What you can do

| Feature | What it does |
|---|---|
| Live EMI calculation | Recalculates as loan inputs change |
| Principal & interest summary | Separates the amount borrowed from interest payable |
| Payment visualization | Interactive doughnut chart for the repayment split |
| Flexible inputs | Numeric fields and sliders |
| Input validation | Clear feedback for values outside supported limits |
| Zero-interest support | Handles 0% interest without dividing by zero |
| Reset | Restores the calculator's default values |
| Responsive layout | Works across desktop, tablet, and mobile screens |

## Under the hood

The calculator uses the standard reducing-balance EMI formula:

<div align="center">

**EMI = P × R × (1 + R)ⁿ / ((1 + R)ⁿ − 1)**

</div>

- **P** — principal loan amount
- **R** — monthly interest rate (annual rate ÷ 12 ÷ 100)
- **n** — loan tenure in months

For a zero-interest loan, the calculation becomes:

**EMI = Principal ÷ Tenure**

### Supported input limits

| Input | Supported range |
|---|---:|
| Loan amount | ₹10,000 – ₹1,00,00,000 |
| Annual interest rate | 0% – 30% |
| Loan tenure | 1 – 360 months |

## Built with

- **React** — component-based interface
- **JavaScript (ES6+)** — calculation and interaction logic
- **Vite** — development and production build
- **CSS3** — responsive styling
- **Recharts** — principal-versus-interest chart
- **Lucide React** — interface icons

## A small engineering detail

The chart is lazy-loaded so the visualization code does not need to be part of the initial page load. This keeps the main application bundle lighter and loads the chart when it is needed.

## Run it locally

```bash
git clone https://github.com/ChilukaMinender/credit-emi-studio.git
cd credit-emi-studio
npm install
npm run dev
```

Open the local address printed by Vite.

### Useful scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the local development server |
| `npm run build` | Create the production build |
| `npm run lint` | Run ESLint checks |
| `npm run preview` | Preview the production build |

## Validation & quality checks

The project has been checked against standard and zero-interest calculations, invalid amount/rate/tenure values, and reset behavior. ESLint checks pass, and the production build completes successfully.

## Project structure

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

## About this project

This is an independent sample implementation created as a frontend development assessment project.

**Disclaimer:** Results are estimates for learning and planning. Actual repayment amounts may differ based on lender terms, fees, compounding rules, and other charges.

---

<div align="center">

**Built by [Chiluka Minender](https://github.com/ChilukaMinender)**

[Portfolio](https://minender-portfolio.netlify.app/) ·
[LinkedIn](https://www.linkedin.com/in/chiluka-minender) ·
[Email](mailto:mininani73374@gmail.com)

<sub>Make the numbers clear. Make the decision informed.</sub>

</div>
