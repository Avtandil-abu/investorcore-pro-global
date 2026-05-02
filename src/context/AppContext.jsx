import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
    // Lock language to English and default currency to USD for the global market
    const [lang] = useState('en');
    const [currency, setCurrency] = useState('USD');

    // Exchange rate is set to 1 as we are operating in a single currency (USD) environment.
    // This ensures mathematical consistency across modules that might still reference the 'rate' variable.
    const [rate] = useState(1);

    return (
        <AppContext.Provider value={{
            lang,
            currency,
            setCurrency,
            rate
        }}>
            {children}
        </AppContext.Provider>
    );
};

export const useApp = () => useContext(AppContext);