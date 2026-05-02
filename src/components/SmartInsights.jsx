import React from 'react';
import { TrendingUp, AlertCircle, CheckCircle } from 'lucide-react';

const SmartInsights = ({ roi }) => {

    const isLow = roi < 4;
    const isExcellent = roi > 10;


    const colors = {
        low: { main: '#f87171', bg: 'rgba(248, 113, 113, 0.08)', text: '#fca5a5' },
        stable: { main: '#4ade80', bg: 'rgba(74, 222, 128, 0.05)', text: '#ccc' },
        excellent: { main: '#D4AF37', bg: 'rgba(212, 175, 55, 0.08)', text: '#eee' }
    };

    const currentTheme = isLow ? colors.low : (isExcellent ? colors.excellent : colors.stable);

    const getInsight = () => {
        if (isExcellent) return "This project shows exceptional performance, significantly outperforming standard market indices.";
        if (roi >= 4) return "A solid and stable investment. The returns are consistent with healthy real estate market trends.";
        return "The projected ROI is lower than average. Consider reviewing expenses or local market appreciation rates.";
    };

    return (
        <div style={{
            backgroundColor: currentTheme.bg,
            border: `1px solid ${currentTheme.main}33`,
            padding: '24px',
            borderRadius: '28px',
            display: 'flex',
            flexDirection: 'column',
            gap: '18px',
            transition: 'all 0.4s ease'
        }}>
            <div style={{ display: 'flex', gap: '18px', alignItems: 'flex-start' }}>
                <div style={{
                    backgroundColor: currentTheme.main,
                    padding: '10px',
                    borderRadius: '14px',
                    color: '#000',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}>
                    {isLow ? <AlertCircle size={22} /> : (isExcellent ? <TrendingUp size={22} /> : <CheckCircle size={22} />)}
                </div>
                <div>
                    <h4 style={{
                        color: currentTheme.main,
                        fontSize: '13px',
                        fontWeight: '900',
                        margin: '0 0 8px 0',
                        textTransform: 'uppercase',
                        letterSpacing: '1px'
                    }}>
                        Market Insight:
                    </h4>
                    <p style={{
                        color: currentTheme.text,
                        fontSize: '14px',
                        lineHeight: '1.6',
                        margin: 0,
                        fontFamily: "'Inter', sans-serif"
                    }}>
                        {getInsight()}
                    </p>
                </div>
            </div>


            <div style={{
                marginTop: '10px',
                paddingTop: '15px',
                borderTop: '1px solid rgba(212, 175, 55, 0.1)',
                opacity: 0.6
            }}>
                <p style={{ fontSize: '10px', color: '#aaa', lineHeight: '1.4', margin: 0 }}>
                    * Projections are based on **U.S. Census Bureau** housing inventory trends
                    and **FRED (Federal Reserve Economic Data)** mortgage indices.
                </p>
            </div>
        </div>
    );
};

export default SmartInsights;