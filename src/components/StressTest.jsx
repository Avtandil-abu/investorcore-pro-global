import React, { useState } from 'react';
import { ShieldAlert, ArrowDownCircle, AlertTriangle, TrendingUp } from 'lucide-react';

const StressTooltip = ({ text }) => {
    const [show, setShow] = useState(false);
    return (
        <div style={{ position: 'relative', display: 'inline-block', marginLeft: '6px' }}>
            <div
                onMouseEnter={() => setShow(true)}
                onMouseLeave={() => setShow(false)}
                style={{
                    cursor: 'help', color: '#D4AF37', border: '1px solid rgba(212, 175, 55, 0.4)',
                    borderRadius: '50%', width: '14px', height: '14px', display: 'flex',
                    alignItems: 'center', justifyContent: 'center', fontSize: '9px', fontWeight: 'bold'
                }}
            >i</div>
            {show && (
                <div style={{
                    position: 'absolute', bottom: '145%', left: '50%', transform: 'translateX(-50%)',
                    backgroundColor: '#1a1a1a', color: '#eee', padding: '12px', borderRadius: '12px',
                    width: '200px', fontSize: '11px', border: '1px solid #D4AF37', zIndex: 9999,
                    boxShadow: '0 10px 30px rgba(0,0,0,0.8)', lineHeight: '1.5', pointerEvents: 'none',
                    textAlign: 'left'
                }}>
                    {text}
                    <div style={{
                        position: 'absolute', top: '100%', left: '50%', transform: 'translateX(-50%)',
                        borderWidth: '5px', borderStyle: 'solid',
                        borderColor: '#D4AF37 transparent transparent transparent'
                    }}></div>
                </div>
            )}
        </div>
    );
};

const StressTest = ({ currentRoi, years }) => {
    const annualRoi = currentRoi / (years || 1);

    const rentDropAnnual = (annualRoi - 1.5).toFixed(1);
    const marketCrashAnnual = (annualRoi * 0.5).toFixed(1);
    const mortgageSpikeAnnual = (annualRoi - 2.0).toFixed(1);

    const content = {
        title: "Investment Stress Test",
        desc: "Simulated ROI during potential market volatility:",
        scenario1: "Rent Vacancy/Drop",
        scenario2: "Market Stagnation",
        scenario3: "Rate Hike (2%)",
        impact: "Est. ROI",
        tt1: "Scenario: 10% decrease in rental income or increased vacancy periods.",
        tt2: "Scenario: 0% property value growth (no capital appreciation).",
        tt3: "Scenario: Interest rates increase by 200 basis points on refinancing."
    };

    const boxStyle = {
        flex: 1, padding: '15px', borderRadius: '18px', backgroundColor: 'rgba(255, 255, 255, 0.02)',
        border: '1px solid rgba(255, 255, 255, 0.05)', display: 'flex', flexDirection: 'column',
        gap: '6px', minWidth: '120px'
    };

    return (
        <div style={{
            background: 'linear-gradient(145deg, rgba(239, 68, 68, 0.12), rgba(0, 0, 0, 0.2))',
            borderRadius: '28px', padding: '25px', border: '1px solid rgba(239, 68, 68, 0.2)', marginTop: '20px'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '15px' }}>
                <div style={{ padding: '8px', backgroundColor: 'rgba(239, 68, 68, 0.2)', borderRadius: '12px', color: '#ef4444' }}>
                    <ShieldAlert size={22} />
                </div>
                <span style={{ fontSize: '15px', fontWeight: '900', color: '#fff', textTransform: 'uppercase', letterSpacing: '1px' }}>
                    {content.title}
                </span>
            </div>

            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '12px', marginBottom: '20px', lineHeight: '1.4' }}>
                {content.desc}
            </p>

            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                {/* 1. Rent Drop */}
                <div style={boxStyle}>
                    <div style={{ color: '#fbbf24', fontSize: '11px', fontWeight: 'bold', display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
                        <ArrowDownCircle size={14} style={{ marginRight: '6px' }} /> {content.scenario1}
                        <StressTooltip text={content.tt1} />
                    </div>
                    <div style={{ color: '#fff', fontSize: '18px', fontWeight: '900' }}>
                        {rentDropAnnual}% <span style={{ fontSize: '10px', color: '#fbbf24', opacity: 0.6, marginLeft: '2px' }}>{content.impact}</span>
                    </div>
                </div>

                {/* 2. Stagnation */}
                <div style={boxStyle}>
                    <div style={{ color: '#ef4444', fontSize: '11px', fontWeight: 'bold', display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
                        <AlertTriangle size={14} style={{ marginRight: '6px' }} /> {content.scenario2}
                        <StressTooltip text={content.tt2} />
                    </div>
                    <div style={{ color: '#fff', fontSize: '18px', fontWeight: '900' }}>
                        {marketCrashAnnual}% <span style={{ fontSize: '10px', color: '#ef4444', opacity: 0.6, marginLeft: '2px' }}>{content.impact}</span>
                    </div>
                </div>

                {/* 3. Rate Hike */}
                <div style={boxStyle}>
                    <div style={{ color: '#60a5fa', fontSize: '11px', fontWeight: 'bold', display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
                        <TrendingUp size={14} style={{ marginRight: '6px' }} /> {content.scenario3}
                        <StressTooltip text={content.tt3} />
                    </div>
                    <div style={{ color: '#fff', fontSize: '18px', fontWeight: '900' }}>
                        {mortgageSpikeAnnual}% <span style={{ fontSize: '10px', color: '#60a5fa', opacity: 0.6, marginLeft: '2px' }}>{content.impact}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StressTest;