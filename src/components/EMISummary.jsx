import { IndianRupee, TrendingUp, Wallet, CalendarCheck } from "lucide-react";

function EMISummary({ result, principal, tenure }) {
    const formatCurrency = (value) =>
        new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 2,
        }).format(value);

    const summaryCards = [
        {
            label: "Loan Amount",
            value: formatCurrency(principal),
            icon: Wallet,
            className: "principal-card",
        },
        {
            label: "Total Interest",
            value: formatCurrency(result.totalInterest),
            icon: TrendingUp,
            className: "interest-card",
        },
        {
            label: "Total Repayment",
            value: formatCurrency(result.totalPayment),
            icon: IndianRupee,
            className: "repayment-card",
        },
    ];

    return (
        <section className="emi-summary">
            <div className="emi-highlight">
                <div className="emi-label">
                    <CalendarCheck size={20} />
                    <span>YOUR MONTHLY EMI</span>
                </div>

                <h1>{formatCurrency(result.emi)}</h1>

                <p>
                    Your estimated monthly instalment for {tenure} months.
                </p>
            </div>

            <div className="summary-grid">
                {summaryCards.map((card) => {
                    const Icon = card.icon;

                    return (
                        <div
                            className={`summary-card ${card.className}`}
                            key={card.label}
                        >
                            <div className="summary-card-icon">
                                <Icon size={20} />
                            </div>

                            <span>{card.label}</span>
                            <h3>{card.value}</h3>
                        </div>
                    );
                })}
            </div>

            <div className="summary-note">
                <span>ⓘ</span>
                <p>
                    This is an estimate based on the loan details provided.
                    Actual EMI may vary depending on lender terms and charges.
                </p>
            </div>
        </section>
    );
}

export default EMISummary;