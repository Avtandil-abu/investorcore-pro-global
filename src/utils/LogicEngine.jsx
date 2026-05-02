// src/utils/LogicEngine.jsx

export const calculateInvestment = (inputs) => {

    const price = Number(inputs.price) || 0;
    const initialMonthlyRent = Number(inputs.rent) || 0;
    const rentGrowth = Number(inputs.rentGrowth) / 100 || 0;
    const growth = Number(inputs.growth) / 100 || 0;
    const years = Number(inputs.years) || 1;
    const taxRate = Number(inputs.tax) / 100 || 0;

    const downPaymentPercent = Number(inputs.downPayment) / 100 || 0;
    const loan = price * (1 - downPaymentPercent);
    const mortgageRateValue = Number(inputs.mortgageRate) / 100 || 0;
    const monthlyMortgageRate = mortgageRateValue / 12;


    const mortgageTermMonths = 240;
    const monthlyMortgage = (loan > 0 && monthlyMortgageRate > 0)
        ? (loan * monthlyMortgageRate * Math.pow(1 + monthlyMortgageRate, mortgageTermMonths)) / (Math.pow(1 + monthlyMortgageRate, mortgageTermMonths) - 1)
        : 0;


    let totalNetRentIncome = 0;
    for (let i = 1; i <= years; i++) {

        const currentYearMonthlyRent = initialMonthlyRent * Math.pow(1 + rentGrowth, i - 1);
        const netYearlyRent = (currentYearMonthlyRent * 12) * (1 - taxRate);
        totalNetRentIncome += (netYearlyRent - (monthlyMortgage * 12));
    }

    const finalPrice = price * Math.pow(1 + growth, years);
    const appreciation = finalPrice - price;
    const totalProfit = appreciation + totalNetRentIncome;
    const investedCapital = price * downPaymentPercent;

    const firstYearNetRent = (initialMonthlyRent * 12 * (1 - taxRate)) - (monthlyMortgage * 12);
    const annualAppreciation = (finalPrice - price) / years;
    const annualTotalBenefit = firstYearNetRent + annualAppreciation;

    const calculatedBreakeven = annualTotalBenefit > 0
        ? (investedCapital / annualTotalBenefit).toFixed(1)
        : "∞";

    return {
        totalProfit: totalProfit,
        monthlyCashflow: (initialMonthlyRent * (1 - taxRate) - monthlyMortgage),
        monthlyMortgage: monthlyMortgage,
        investedCapital: investedCapital,
        finalPrice: finalPrice,
        appreciation: appreciation,
        rent: initialMonthlyRent,
        price: price,
        roi: investedCapital > 0 ? Math.round((totalProfit / investedCapital) * 100) : 0,
        breakeven: calculatedBreakeven
    };
};