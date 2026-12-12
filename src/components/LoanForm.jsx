import { IndianRupee, Percent, CalendarDays } from "lucide-react";

function LoanForm({ values, onChange, errors }) {
    const fields = [
        {
            name: "amount",
            label: "Loan Amount",
            icon: IndianRupee,
            min: 10000,
            max: 10000000,
            step: 10000,
            suffix: "",
            description: "Enter your required loan amount",
        },
        {
            name: "rate",
            label: "Interest Rate",
            icon: Percent,
            min: 0,
            max: 30,
            step: 0.1,
            suffix: "%",
            description: "Annual interest rate",
        },
        {
            name: "tenure",
            label: "Loan Tenure",
            icon: CalendarDays,
            min: 1,
            max: 360,
            step: 1,
            suffix: "months",
            description: "Repayment duration in months",
        },
    ];

    const formatAmount = (value) =>
        Number(value).toLocaleString("en-IN");

    return (
        <section className="loan-form">
            <div className="section-heading">
                <span className="eyebrow">LOAN CONFIGURATION</span>
                <h2>Customize your loan</h2>
                <p>Adjust the details to calculate your monthly repayment.</p>
            </div>

            {fields.map((field) => {
                const Icon = field.icon;

                return (
                    <div className="form-group" key={field.name}>
                        <div className="field-header">
                            <label htmlFor={field.name}>
                                <Icon size={18} />
                                {field.label}
                            </label>

                            <span className="field-description">
                                {field.description}
                            </span>
                        </div>

                        <div className="input-wrapper">
                            <input
                                id={field.name}
                                type="number"
                                min={field.min}
                                max={field.max}
                                step={field.step}
                                value={values[field.name]}
                                onChange={(event) =>
                                    onChange(field.name, event.target.value)
                                }
                                aria-invalid={Boolean(errors[field.name])}
                                aria-describedby={
                                    errors[field.name]
                                        ? `${field.name}-error`
                                        : undefined
                                }
                            />

                            <span className="input-suffix">
                                {field.name === "amount" ? "INR" : field.suffix}
                            </span>
                        </div>

                        <input
                            className="range-slider"
                            type="range"
                            min={field.min}
                            max={field.max}
                            step={field.step}
                            value={Math.min(
                                field.max,
                                Math.max(
                                    field.min,
                                    Number(values[field.name]) || field.min
                                )
                            )}
                            onChange={(event) =>
                                onChange(field.name, event.target.value)
                            }
                            aria-label={`${field.label} slider`}
                        />

                        <div className="range-labels">
                            <span>
                                {field.name === "amount"
                                    ? `₹${formatAmount(field.min)}`
                                    : `${field.min}${field.suffix}`}
                            </span>

                            <span>
                                {field.name === "amount"
                                    ? `₹${formatAmount(field.max)}`
                                    : `${field.max}${field.suffix}`}
                            </span>
                        </div>

                        {errors[field.name] && (
                            <p
                                className="field-error"
                                id={`${field.name}-error`}
                                role="alert"
                            >
                                {errors[field.name]}
                            </p>
                        )}
                    </div>
                );
            })}
        </section>
    );
}

export default LoanForm;