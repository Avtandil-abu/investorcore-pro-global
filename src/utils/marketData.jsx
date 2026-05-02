// src/utils/marketData.js

export const getLiveMarketRates = () => {
    return {

        avgMortgageRate: 6.8,   // Average 30-year fixed mortgage rate in US
        marketGrowth: 4.2,      // Annual Real Estate Appreciation (Historical average)
        rentInflation: 3.5,     // Annual Rental Growth Rate


        defaultPrice: 350000,   // Median home price
        defaultRent: 2100,      // Median monthly rent

        lastUpdated: new Date().toLocaleDateString('en-US'),
        source: "US Market Average"
    };
};