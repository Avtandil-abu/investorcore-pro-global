import React from 'react';
import { RefreshCw } from 'lucide-react';

const HeaderControls = ({ onReset }) => {
    return (
        <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
        }}>
            <div style={{
                padding: '6px 12px',
                backgroundColor: 'rgba(212, 175, 55, 0.1)',
                border: '1px solid rgba(212, 175, 55, 0.3)',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center'
            }}>
                <span style={{
                    color: '#D4AF37',
                    fontSize: '10px',
                    fontWeight: '900',
                    letterSpacing: '1px'
                }}>
                    USD ($)
                </span>
            </div>

            <button
                onClick={onReset}
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    backgroundColor: 'rgba(255, 71, 71, 0.05)',
                    border: '1px solid rgba(255, 71, 71, 0.2)',
                    color: '#f87171',
                    padding: '6px 14px',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '10px',
                    fontWeight: '900',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                    transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(255, 71, 71, 0.1)';
                    e.currentTarget.style.borderColor = '#f87171';
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(255, 71, 71, 0.05)';
                    e.currentTarget.style.borderColor = 'rgba(255, 71, 71, 0.2)';
                }}
            >
                <RefreshCw size={12} />
                Reset Analysis
            </button>
        </div>
    );
};

export default HeaderControls;