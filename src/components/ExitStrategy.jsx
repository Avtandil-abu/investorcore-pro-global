import React, { useState } from 'react';
import { LogOut, Info, TrendingUp } from 'lucide-react';

const ExitStrategy = ({ years, price, growth, mortgageRate, downPayment, currSym = '$' }) => {
    const [showInfo, setShowInfo] = useState(false);

    // ამერიკული საშუალო ინფლაციის მაჩვენებელი (3.5% რეალისტურია გრძელვადიანი გათვლებისთვის)
    const INFLATION_RATE = 0.035;

    // ოპტიმალური წლის გამოთვლის ლოგიკა (რჩება იგივე, რადგან მათემატიკურად გამართულია)
    const calculateOptimalYear = () => {
        let baseYear = Math.round(years * 0.5);
        if (mortgageRate > 7) baseYear += 2;   // აშშ-ში 7%+ უკვე მაღალ განაკვეთად ითვლება
        if (mortgageRate < 5) baseYear -= 1;    // 5%-ზე დაბალი ითვლება იაფ ფულად
        return Math.min(Math.max(baseYear, 5), 12);
    };

    const optimalYear = calculateOptimalYear();

    const projectedPrice = price * Math.pow(1 + (growth / 100), optimalYear);
    const initialLoan = price * (1 - (downPayment / 100));
    const remainingDebt = initialLoan * (1 - (optimalYear / years));
    const nominalEquity = projectedPrice - remainingDebt;
    const realEquityToday = nominalEquity / Math.pow(1 + INFLATION_RATE, optimalYear);

    // ტექსტები მხოლოდ ინგლისურად CodeCanyon-ის სტანდარტით
    const content = {
        title: "Exit Strategy (Analysis)",
        optYear: "Optimal Reinvestment Window",
        equityLabel: `Est. Equity in Year ${optimalYear}`,
        advice: "Adjusted for a 3.5% estimated inflation to show the real purchasing power of your future capital in today's USD value.",
        peakLabel: "Investment Liquidity Peak",
        unit: "Years"
    };

    return (
        <div style={{
            backgroundColor: 'rgba(37, 99, 235, 0.05)',
            borderRadius: '30px',
            padding: '24px',
            border: '1px solid rgba(37, 99, 235, 0.2)',
            display: 'flex',
            flexDirection: 'column',
            gap: '18px',
            position: 'relative'
        }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#60a5fa' }}>
                    <LogOut size={20} />
                    <span style={{
                        fontSize: '12px',
                        fontWeight: '900',
                        textTransform: 'uppercase',
                        letterSpacing: '1.5px'
                    }}>
                        {content.title}
                    </span>
                </div>
                <div style={{ position: 'relative' }}>
                    <Info
                        size={18}
                        style={{ color: '#60a5fa', cursor: 'help', opacity: 0.6 }}
                        onMouseEnter={() => setShowInfo(true)}
                        onMouseLeave={() => setShowInfo(false)}
                    />
                    {showInfo && (
                        <div style={{
                            position: 'absolute', bottom: '140%', right: 0,
                            backgroundColor: '#1a1a1a', color: '#eee',
                            padding: '14px', borderRadius: '16px', width: '240px',
                            fontSize: '12px', border: '1px solid #2563eb',
                            zIndex: 100, boxShadow: '0 15px 40px rgba(0,0,0,0.8)',
                            pointerEvents: 'none', lineHeight: '1.5'
                        }}>
                            {content.advice}
                        </div>
                    )}
                </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <div>
                    <p style={{ color: '#888', fontSize: '11px', margin: '0 0 8px 0', textTransform: 'uppercase', fontWeight: 'bold' }}>
                        {content.optYear}
                    </p>
                    <h4 style={{ color: '#fff', fontSize: '32px', fontWeight: '900', margin: 0, fontFamily: "'Inter', sans-serif" }}>
                        {optimalYear} <span style={{ fontSize: '16px', color: '#60a5fa' }}>{content.unit}</span>
                    </h4>
                </div>
                <div style={{ textAlign: 'right' }}>
                    <p style={{ color: '#888', fontSize: '11px', margin: '0 0 8px 0', textTransform: 'uppercase', fontWeight: 'bold' }}>
                        {content.equityLabel}
                    </p>
                    <h4 style={{ color: '#4ade80', fontSize: '26px', fontWeight: '900', margin: 0 }}>
                        {currSym}{Math.round(realEquityToday).toLocaleString()}
                    </h4>
                </div>
            </div>

            <div style={{
                display: 'flex', alignItems: 'center', gap: '10px',
                padding: '12px', backgroundColor: 'rgba(74, 222, 128, 0.05)',
                borderRadius: '16px', border: '1px solid rgba(74, 222, 128, 0.15)'
            }}>
                <TrendingUp size={16} color="#4ade80" />
                <span style={{ fontSize: '11px', color: '#4ade80', fontWeight: '900', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    {content.peakLabel}
                </span>
            </div>
        </div>
    );
};

export default ExitStrategy;