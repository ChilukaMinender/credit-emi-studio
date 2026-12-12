import {
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
    Tooltip,
} from "recharts";

const formatCurrency = (value) =>
    new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
    }).format(value);

// Custom tooltip declared outside the main component
function CustomTooltip({ active, payload }) {
    if (active && payload && payload.length) {
        return (
            <div className="chart-tooltip">
                <strong>{payload[0].name}</strong>
                <p>{formatCurrency(payload[0].value)}</p>
            </div>
        );
    }

    return null;
}

function LoanBreakdown({ principal, totalInterest }) {
    const data = [
        {
            name: "Principal Amount",
            value: principal,
            color: "#2563eb",
        },
        {
            name: "Total Interest",
            value: totalInterest,
            color: "#f59e0b",
        },
    ];

    return (
        <section className="loan-breakdown">
            <div className="section-heading">
                <span className="eyebrow">PAYMENT ANALYSIS</span>
                <h2>Where does your money go?</h2>
                <p>
                    Understand the split between principal and interest.
                </p>
            </div>

            <div className="chart-container">
                <ResponsiveContainer width="100%" height={260}>
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            innerRadius={75}
                            outerRadius={105}
                            paddingAngle={4}
                            dataKey="value"
                            stroke="none"
                        >
                            {data.map((entry) => (
                                <Cell
                                    key={entry.name}
                                    fill={entry.color}
                                />
                            ))}
                        </Pie>

                        <Tooltip content={<CustomTooltip />} />
                    </PieChart>
                </ResponsiveContainer>

                <div className="chart-center">
                    <span>Total Payment</span>
                    <strong>
                        {formatCurrency(principal + totalInterest)}
                    </strong>
                </div>
            </div>

            <div className="chart-legend">
                {data.map((item) => (
                    <div className="legend-item" key={item.name}>
                        <span
                            className="legend-dot"
                            style={{ backgroundColor: item.color }}
                        />

                        <span>{item.name}</span>

                        <strong>{formatCurrency(item.value)}</strong>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default LoanBreakdown;