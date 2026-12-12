import { useState, lazy, Suspense } from "react";

import LoanForm from "./components/LoanForm";
import EMISummary from "./components/EMISummary";
import { calculateEMI } from "./utils/emiCalculator";

import "./App.css";

// Load the chart component only when required
const LoanBreakdown = lazy(
    () => import("./components/LoanBreakdown")
);

const INITIAL_VALUES = {
    amount: "500000",
    rate: "10",
    tenure: "60",
};

function validateInputs(values) {
    const errors = {};

    const amount = Number(values.amount);
    const rate = Number(values.rate);
    const tenure = Number(values.tenure);

    if (values.amount.trim() === "" || !Number.isFinite(amount)) {
        errors.amount = "Please enter a valid loan amount.";
    } else if (amount < 10000 || amount > 10000000) {
        errors.amount = "Loan amount must be between ₹10,000 and ₹1 crore.";
    }

    if (values.rate.trim() === "" || !Number.isFinite(rate)) {
        errors.rate = "Please enter a valid interest rate.";
    } else if (rate < 0 || rate > 30) {
        errors.rate = "Interest rate must be between 0% and 30%.";
    }

    if (values.tenure.trim() === "" || !Number.isFinite(tenure)) {
        errors.tenure = "Please enter a valid loan tenure.";
    } else if (!Number.isInteger(tenure) || tenure < 1 || tenure > 360) {
        errors.tenure = "Tenure must be between 1 and 360 whole months.";
    }

    return errors;
}

function App() {
    const [values, setValues] = useState(INITIAL_VALUES);

    const errors = validateInputs(values);
    const isValid = Object.keys(errors).length === 0;

    const result = isValid
        ? calculateEMI(
              Number(values.amount),
              Number(values.rate),
              Number(values.tenure)
          )
        : null;

    const handleChange = (name, value) => {
        setValues((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    const handleReset = () => {
        setValues({ ...INITIAL_VALUES });
    };

    return (
        <main className="app-container">
            <header className="app-header">
                <div className="brand">
                    <div className="brand-icon">₹</div>

                    <div>
                        <h2>Credit EMI Studio</h2>
                        <span>SMART LOAN PLANNING</span>
                    </div>
                </div>

                <div className="header-badge">
                    <span className="status-dot"></span>
                    Free EMI Calculator
                </div>
            </header>

            <section className="hero-section">
                <span className="hero-tag">
                    PLAN SMARTER. BORROW BETTER.
                </span>

                <h1>
                    Understand your loan.
                    <br />
                    <span>Plan your future.</span>
                </h1>

                <p>
                    Calculate your monthly EMI, understand your interest
                    payments and make informed borrowing decisions.
                </p>
            </section>

            <section className="calculator-layout">
                <div className="calculator-panel">
                    <LoanForm
                        values={values}
                        onChange={handleChange}
                        errors={errors}
                    />

                    <button
                        type="button"
                        className="reset-button"
                        onClick={handleReset}
                    >
                        Reset calculator
                    </button>
                </div>

                <div className="results-panel">
                    {result ? (
                        <>
                            <EMISummary
                                result={result}
                                principal={Number(values.amount)}
                                tenure={Number(values.tenure)}
                            />

                            <Suspense
                                fallback={
                                    <p role="status">
                                        Loading payment breakdown...
                                    </p>
                                }
                            >
                                <LoanBreakdown
                                    principal={Number(values.amount)}
                                    totalInterest={result.totalInterest}
                                />
                            </Suspense>
                        </>
                    ) : (
                        <div className="empty-results" role="status">
                            <h2>Let's calculate your EMI</h2>

                            <p>
                                Enter valid loan details to see your
                                estimated monthly payment.
                            </p>
                        </div>
                    )}
                </div>
            </section>

            <footer className="app-footer">
                <p>
                    © 2026 Credit EMI Studio. Built for smarter financial
                    planning.
                </p>

                <p>
                    Calculations are estimates and do not constitute a
                    loan offer.
                </p>
            </footer>
        </main>
    );
}

export default App;