import React, { useState } from 'react';
import { Info } from 'lucide-react';

const ResultCard = ({ label, value, color, tooltip, currSym = '$' }) => {
    const [showTooltip, setShowTooltip] = useState(false);

    const formatValue = (val) => {
        const isNegative = val < 0;
        const absoluteValue = Math.abs(val).toLocaleString('en-US', {
            maximumFractionDigits: 0
        });
        return isNegative ? `-${currSym}${absoluteValue}` : `${currSym}${absoluteValue}`;
    };

    return (
        <div style={{
            backgroundColor: '#111',
            padding: '24px 20px',
            borderRadius: '30px',
            border: '1px solid #222',
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            minHeight: '130px',
            transition: 'all 0.3s ease',
            cursor: 'default'
        }}>
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '15px'
            }}>
                <p style={{
                    color: '#D4AF37',
                    fontSize: '11px',
                    fontWeight: '900',
                    textTransform: 'uppercase',
                    margin: 0,
                    letterSpacing: '1.5px'
                }}>
                    {label}
                </p>

                {tooltip && (
                    <div style={{ position: 'relative' }}>
                        <Info
                            size={20}
                            style={{
                                color: '#D4AF37',
                                cursor: 'help',
                                opacity: showTooltip ? 1 : 0.5,
                                transition: '0.3s'
                            }}
                            onMouseEnter={() => setShowTooltip(true)}
                            onMouseLeave={() => setShowTooltip(false)}
                        />

                        {showTooltip && (
                            <div style={{
                                position: 'absolute',
                                bottom: '140%',
                                right: '-10px',
                                backgroundColor: '#1a1a1a',
                                color: '#ffffff',
                                padding: '16px 20px',
                                borderRadius: '16px',
                                width: '280px',
                                fontSize: '13px',
                                border: '1px solid #D4AF37',
                                zIndex: 99999,
                                boxShadow: '0 20px 50px rgba(0,0,0,0.9)',
                                lineHeight: '1.6',
                                textAlign: 'left',
                                visibility: 'visible',
                                opacity: 1,
                                pointerEvents: 'auto'
                            }}>
                                <strong style={{ color: '#D4AF37', display: 'block', marginBottom: '8px', textTransform: 'uppercase', fontSize: '11px' }}>
                                    Information
                                </strong>
                                {tooltip}

                                {/* ისარი (Arrow) */}
                                <div style={{
                                    position: 'absolute',
                                    top: '100%',
                                    right: '15px',
                                    width: '0',
                                    height: '0',
                                    borderLeft: '8px solid transparent',
                                    borderRight: '8px solid transparent',
                                    borderTop: '8px solid #D4AF37'
                                }}></div>
                            </div>
                        )}
                    </div>
                )}
            </div>

            <h3 style={{
                color: value < 0 ? '#ff5f5f' : color,
                fontSize: '32px',
                fontWeight: '900',
                marginTop: '0',
                marginBottom: 0,
                letterSpacing: '-1px',
                fontFamily: "'Inter', sans-serif"
            }}>
                {formatValue(value)}
            </h3>
        </div>
    );
};

export default ResultCard;