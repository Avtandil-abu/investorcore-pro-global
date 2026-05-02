import React from 'react';
import { TrendingUp } from 'lucide-react';

const ComparisonModule = ({ price, rent, years, downPayment, stats, currSym = '$', lang = 'en' }) => {

    // ამერიკული ბაზრისთვის საშუალო წლიური ამონაგები ალტერნატიულ ინვესტიციაზე (მაგ. ინდექს ფონდები)
    // 0.05 ნიშნავს 5%-ს, რაც აშშ-ში რეალისტური კონსერვატიული მაჩვენებელია
    const annualReturnRate = 0.05;

    const alternateInvestment = (price * (downPayment / 100)) * Math.pow(1 + annualReturnRate, years);
    const totalRentPaid = rent * 12 * years;
    const depPlusRent = alternateInvestment - totalRentPaid;
    const isPurchaseBetter = stats.totalProfit > depPlusRent;

    // მხოლოდ ინგლისური ვერსია CodeCanyon-ისთვის
    // სხვა ენები უნდა გაიტანო Perfex-ის ენის ფაილებში (english_lang.php)
    const content = {
        title: 'Investment Comparison',
        buy: 'Ownership Scenario',
        dep: 'Alternative Investment',
        buyDesc: `Net profit after ${years} years`,
        depDesc: 'Potential growth in S&P 500 / Index',
        yes: '✓ Real estate investment is more profitable',
        no: '✕ Alternative investment yields better results'
    };

    // ციფრების ფორმატირება ამერიკულ სტანდარტზე (მაგ: 1,000,000)
    const formatCurrency = (val) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: currSym === '$' ? 'USD' : 'USD', // თუ სხვა ვალუტაა, აქ შეგიძლია დინამიური გახადო
            maximumFractionDigits: 0
        }).format(Math.round(val));
    };

    return (
        <div style={{
            padding: '35px',
            borderRadius: '40px',
            background: 'linear-gradient(145deg, #0a0a0a, #111)',
            border: '1px solid #222',
            width: '100%',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            minHeight: '520px',
            fontFamily: "'Inter', sans-serif" // სტანდარტული UI ფონტი
        }}>
            <div>
                <h3 style={{ color: '#D4AF37', marginBottom: '30px', display: 'flex', alignItems: 'center', gap: '12px', fontSize: '20px' }}>
                    <TrendingUp size={24} /> {content.title}
                </h3>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                    {/* Purchase Scenario Card */}
                    <div style={{ padding: '25px', borderRadius: '25px', backgroundColor: '#070707', border: '1px solid #2563eb44', textAlign: 'center' }}>
                        <p style={{ fontSize: '12px', color: '#60a5fa', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '15px' }}>{content.buy}</p>
                        <div style={{ fontSize: '28px', fontWeight: '900', color: '#fff', marginBottom: '10px' }}>
                            {formatCurrency(stats.totalProfit)}
                        </div>
                        <p style={{ fontSize: '11px', color: '#888' }}>{content.buyDesc}</p>
                    </div>

                    {/* Alternative Scenario Card */}
                    <div style={{ padding: '25px', borderRadius: '25px', backgroundColor: '#070707', border: '1px solid #D4AF3744', textAlign: 'center' }}>
                        <p style={{ fontSize: '12px', color: '#D4AF37', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '15px' }}>{content.dep}</p>
                        <div style={{ fontSize: '28px', fontWeight: '900', color: '#fff', marginBottom: '10px' }}>
                            {formatCurrency(depPlusRent)}
                        </div>
                        <p style={{ fontSize: '11px', color: '#888' }}>{content.depDesc}</p>
                    </div>
                </div>
            </div>

            {/* Verdict Section */}
            <div style={{
                marginTop: '30px', padding: '20px', borderRadius: '20px', backgroundColor: 'rgba(255,255,255,0.03)',
                textAlign: 'center', border: `1px dashed ${isPurchaseBetter ? '#4ade8044' : '#f8717144'}`
            }}>
                <p style={{ fontSize: '16px', fontWeight: '700', color: isPurchaseBetter ? '#4ade80' : '#f87171', margin: 0 }}>
                    {isPurchaseBetter ? content.yes : content.no}
                </p>
            </div>
        </div>
    );
};

export default ComparisonModule;