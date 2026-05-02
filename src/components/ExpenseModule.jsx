import React, { useState, useEffect } from 'react';
import { Settings } from 'lucide-react';
import InputCard from './InputCard';

const ExpenseModule = ({ totalTax, setTotalTax }) => {
    const [mgmt, setMgmt] = useState(5);
    const [maint, setMaint] = useState(2);
    const [ins, setIns] = useState(1);
    const [vac, setVac] = useState(5);

    // ტექსტები მხოლოდ ინგლისურად საერთაშორისო ბაზრისთვის
    const content = {
        title: "Operating Expenses (NOI)",
        mgmt: "Property Management",
        maint: "Maintenance Reserve",
        ins: "Insurance Policy",
        vac: "Rental Vacancy Rate",
        ttMgmt: "Professional property management fees. Industry standard is typically 8-12% of gross rent.",
        ttMaint: "Monthly capital expenditure reserve for ongoing repairs, appliances, and maintenance.",
        ttIns: "Annual property insurance and third-party liability coverage (approx. 0.5-1.5% of value).",
        ttVac: "Estimated annual period when the property remains unoccupied between tenancies."
    };

    useEffect(() => {
        const sum = (Number(mgmt) || 0) + (Number(maint) || 0) + (Number(ins) || 0) + (Number(vac) || 0);
        setTotalTax(parseFloat(sum.toFixed(1)));
    }, [mgmt, maint, ins, vac, setTotalTax]);

    return (
        <div style={{
            backgroundColor: 'rgba(212, 175, 55, 0.03)',
            borderRadius: '24px',
            padding: '16px 20px',
            border: '1px solid rgba(212, 175, 55, 0.15)',
            marginBottom: '20px',
            width: '100%',
            maxWidth: '415px'
        }}>
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '15px',
                borderBottom: '1px solid rgba(212, 175, 55, 0.1)',
                paddingBottom: '10px'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Settings size={16} color="#D4AF37" />
                    <span style={{
                        fontWeight: '900',
                        color: '#D4AF37',
                        fontSize: '11px',
                        textTransform: 'uppercase',
                        letterSpacing: '1px'
                    }}>
                        {content.title}
                    </span>
                </div>
                <div style={{
                    backgroundColor: 'rgba(212, 175, 55, 0.1)',
                    padding: '2px 8px',
                    borderRadius: '6px',
                    color: '#fff',
                    fontSize: '12px',
                    fontWeight: 'bold'
                }}>
                    Total: {totalTax}%
                </div>
            </div>

            <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '8px'
            }}>
                {/* კომპაქტური ინპუტები */}
                <InputCard label={content.mgmt} value={mgmt} setter={setMgmt} unit="%" min={0} max={25} step={0.5} tooltip={content.ttMgmt} />
                <InputCard label={content.maint} value={maint} setter={setMaint} unit="%" min={0} max={15} step={0.5} tooltip={content.ttMaint} />
                <InputCard label={content.ins} value={ins} setter={setIns} unit="%" min={0} max={5} step={0.1} tooltip={content.ttIns} />
                <InputCard label={content.vac} value={vac} setter={setVac} unit="%" min={0} max={20} step={0.5} tooltip={content.ttVac} />
            </div>
        </div>
    );
};

export default ExpenseModule;