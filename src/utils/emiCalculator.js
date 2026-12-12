export function calculateEMI(principal, annualRate, tenureMonths) {
    if (
        !Number.isFinite(principal) ||
        !Number.isFinite(annualRate) ||
        !Number.isFinite(tenureMonths) ||
        principal <= 0 ||
        annualRate < 0 ||
        tenureMonths <= 0
    ) {
        return null;
    }

    const monthlyRate = annualRate / (12 * 100);

    let emi;

    // Handle zero-interest loans separately
    if (monthlyRate === 0) {
        emi = principal / tenureMonths;
    } else {
        const rateFactor = Math.pow(1 + monthlyRate, tenureMonths);

        emi =
            (principal * monthlyRate * rateFactor) /
            (rateFactor - 1);
    }

    const totalPayment = emi * tenureMonths;
    const totalInterest = totalPayment - principal;

    return {
        emi,
        totalInterest,
        totalPayment,
    };
}