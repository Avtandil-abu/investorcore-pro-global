import React, { useState, useEffect } from 'react';
import { Analytics } from "@vercel/analytics/react";
import InteractiveBackground from './InteractiveBackground';
import './App.css';
import {
  Wallet, DollarSign, Calendar, ShieldCheck,
  AlertTriangle, Zap, Home, Percent, Share2, Check, RefreshCw
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, Tooltip, CartesianGrid } from 'recharts';


import ComparisonModule from './components/ComparisonModule';
import InputCard from './components/InputCard';
import ResultCard from './components/ResultCard';
import ChatButton from './components/ChatButton';
import ExportModule from './components/ExportModule';
import FinancialSummary from './components/FinancialSummary';
import HeaderControls from './components/HeaderControls';
import SmartInsights from './components/SmartInsights';
import ExpenseModule from './components/ExpenseModule';
import MarketBenchmark from './components/MarketBenchmark';
import StressTest from './components/StressTest';
import ExitStrategy from './components/ExitStrategy';
import { Analytics } from '@vercel/analytics/react';

function App() {
  return (
    <>
      <YourMainComponent />
      <Analytics />
    </>
  );
}

import { useApp } from './context/AppContext';
import { calculateInvestment } from './utils/LogicEngine';
import { generateShareLink, parseShareLink } from './utils/shareLink';
import { getLiveMarketRates } from './utils/marketData';

const App = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [copied, setCopied] = useState(false);
  const [activeData, setActiveData] = useState(null);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const { currency } = useApp();


  const [price, setPrice] = useState(() => Number(localStorage.getItem('invest_price')) || 350000);
  const [downPayment, setDownPayment] = useState(() => Number(localStorage.getItem('invest_down')) || 20);
  const [rent, setRent] = useState(() => Number(localStorage.getItem('invest_rent')) || 2500);
  const [years, setYears] = useState(() => Number(localStorage.getItem('invest_years')) || 15);
  const [growth, setGrowth] = useState(() => Number(localStorage.getItem('invest_growth')) || 4.5);
  const [tax, setTax] = useState(() => Number(localStorage.getItem('invest_tax')) || 8);
  const [mortgageRate, setMortgageRate] = useState(() => Number(localStorage.getItem('invest_mortgage_rate')) || 6.5);
  const [rentGrowth, setRentGrowth] = useState(() => Number(localStorage.getItem('invest_rent_growth')) || 3.0);
  const [activeScenario, setActiveScenario] = useState('moderate');
  const [isLinked, setIsLinked] = useState(() => localStorage.getItem('invest_is_linked') === 'true');

  useEffect(() => {
    const market = getLiveMarketRates();
    if (!localStorage.getItem('invest_price')) {
      setPrice(market.defaultPrice);
      setRent(market.defaultRent);
      setGrowth(market.marketGrowth);
      setRentGrowth(market.rentInflation);
      setMortgageRate(market.avgMortgageRate);
    }
  }, []);

  useEffect(() => {
    const sharedData = parseShareLink();
    if (sharedData) {
      if (sharedData.price) setPrice(sharedData.price);
      if (sharedData.rent) setRent(sharedData.rent);
      if (sharedData.downPayment) setDownPayment(sharedData.downPayment);
      if (sharedData.years) setYears(sharedData.years);
      if (sharedData.growth) setGrowth(sharedData.growth);
      if (sharedData.tax) setTax(sharedData.tax);
      if (sharedData.mortgageRate) setMortgageRate(sharedData.mortgageRate);
    }
  }, []);

  useEffect(() => {
    if (isLinked) {
      const syncedRentGrowth = Math.round((growth * 0.7) * 10) / 10;
      setRentGrowth(syncedRentGrowth);
    }
  }, [growth, isLinked]);

  useEffect(() => {
    const data = { price, rent, downPayment, years, growth, tax, mortgageRate, rentGrowth, isLinked };
    Object.keys(data).forEach(key => localStorage.setItem(`invest_${key}`, data[key]));
  }, [price, rent, downPayment, years, growth, tax, mortgageRate, rentGrowth, isLinked]);

  const handleShare = () => {
    const link = generateShareLink({ price, rent, downPayment, years, growth, tax, mortgageRate });
    navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  const resetToDefault = () => {
    const market = getLiveMarketRates();
    setPrice(market.defaultPrice);
    setRent(market.defaultRent);
    setDownPayment(20);
    setYears(15);
    setGrowth(market.marketGrowth);
    setTax(1.2);
    setMortgageRate(market.avgMortgageRate);
    setRentGrowth(market.rentInflation);
    setIsLinked(true);
    localStorage.clear();
  };
  const stats = calculateInvestment({
    price: Number(price), rent: Number(rent), downPayment: Number(downPayment),
    years: Number(years), growth: Number(growth), tax: Number(tax),
    mortgageRate: Number(mortgageRate), rentGrowth: Number(rentGrowth)
  });

  const chartData = Array.from({ length: Number(years) + 1 }, (_, i) => ({
    name: `Year ${i}`,
    value: Math.round(price * Math.pow(1 + Number(growth) / 100, i)),
    equity: Math.round(Math.round(price * Math.pow(1 + Number(growth) / 100, i)) - Math.round(Math.max(0, (price * (1 - downPayment / 100)) * (1 - i / Number(years))))),
  }));

  const displayData = activeData || chartData[chartData.length - 1];

  return (
    <div style={{ backgroundColor: '#050505', color: 'white', minHeight: '100vh', fontFamily: 'Inter, sans-serif' }}>
      <InteractiveBackground className="interactive-bg" />
      <nav style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: isMobile ? '10px 20px' : '20px 40px', borderBottom: '1px solid #111', backgroundColor: 'rgba(5,5,5,0.8)',
        backdropFilter: 'blur(10px)', position: 'sticky', top: 0, zIndex: 1000,
        flexDirection: isMobile ? 'column' : 'row', gap: isMobile ? '15px' : '0'
      }}>
        <div style={{ fontSize: '18px', fontWeight: '900', letterSpacing: '2px', color: '#D4AF37' }}>INVESTORCORE</div>
        <HeaderControls
          // projectName={projectName}
          onReset={resetToDefault}
        />
        <a href="https://github.com/Avtandil-abu/investorcore-docs/blob/main/README.md" target="_blank" rel="noopener noreferrer" className="consult-link-btn">VIEW DOCUMENTATION</a>
      </nav>

      <main id="main-report" style={{ maxWidth: '1200px', margin: '0 auto', padding: isMobile ? '20px' : '40px' }}>
        <header style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h1 style={{ fontSize: isMobile ? '32px' : '48px', fontWeight: '900', letterSpacing: '-2px' }}>
            INVESTOR<span style={{ color: '#2563eb' }}>CORE</span>
          </h1>
          <p style={{ color: '#D4AF37', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '4px', fontWeight: '900' }}>
            Real Estate Investment Analytics Pro
          </p>
        </header>
        <div className="html2pdf__page-break"></div>

        <div style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', gap: '20px' }}>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <button onClick={() => { setGrowth(2.5); setTax(12); setMortgageRate(7.5); setActiveScenario('conservative') }} style={btnStyle(activeScenario === 'conservative', '#666')}><ShieldCheck size={16} /> Conservative</button>
            <button onClick={() => { setGrowth(4.5); setTax(8); setMortgageRate(6.5); setActiveScenario('moderate') }} style={btnStyle(activeScenario === 'moderate', '#D4AF37')}><AlertTriangle size={16} /> Balanced</button>
            <button onClick={() => { setGrowth(7.0); setTax(5); setMortgageRate(5.5); setActiveScenario('aggressive') }} style={btnStyle(activeScenario === 'aggressive', '#2563eb')}><Zap size={16} /> Aggressive</button>
          </div>
          <div style={{ display: 'flex', gap: '12px', width: isMobile ? '100%' : 'auto' }}>
            <ExportModule projectName="investor-core-report" />
            <button onClick={handleShare} style={shareBtnStyle(copied)}>
              {copied ? <Check size={18} /> : <Share2 size={18} />}
              {copied ? "Copied!" : "Share"}
            </button>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1.2fr', gap: isMobile ? '20px' : '40px' }}>
          <section>
            <InputCard
              label="Property Value"
              icon={<DollarSign size={22} />}
              value={price}
              setter={setPrice}
              unit="$"
              min={50000}
              max={5000000}
              step={5000}
              tooltip="The current market price or purchase price of the real estate property."
            />

            <InputCard
              label="Monthly Rent"
              icon={<Wallet size={22} />}
              value={rent}
              setter={setRent}
              unit="$"
              min={0}
              max={50000}
              step={100}
              tooltip="Total expected monthly rental income before any expenses."
            />

            <InputCard
              label="Annual Rent Growth"
              icon={<RefreshCw size={22} />}
              value={rentGrowth}
              setter={setRentGrowth}
              unit="%"
              min={0}
              max={15}
              step={0.5}
              tooltip="Estimated annual percentage increase in rental income due to inflation or market demand."
            />

            <div style={syncBoxStyle}>
              <input
                type="checkbox"
                checked={isLinked}
                onChange={(e) => setIsLinked(e.target.checked)}
                style={{ width: '18px', height: '18px', accentColor: '#D4AF37', cursor: 'pointer' }}
              />
              <span style={{ fontSize: '13px', color: '#D4AF37', fontWeight: 'bold' }}>Sync Rent Growth with Market Appreciation</span>
            </div>

            <InputCard
              label="Market Appreciation"
              icon={<Home size={22} />}
              value={growth}
              setter={setGrowth}
              unit="%"
              min={0}
              max={20}
              step={0.5}
              tooltip="Expected annual increase in the property's overall market value."
            />

            <ExpenseModule totalTax={tax} setTotalTax={setTax} />

            <InputCard
              label="Mortgage Rate"
              icon={<Percent size={22} />}
              value={mortgageRate}
              setter={setMortgageRate}
              unit="%"
              min={1}
              max={15}
              step={0.1}
              tooltip="The annual interest rate for your home loan or mortgage."
            />

            <InputCard
              label="Down Payment"
              icon={<Percent size={22} />}
              value={downPayment}
              setter={setDownPayment}
              unit="%"
              min={0}
              max={100}
              step={5}
              tooltip="The percentage of the property price paid upfront in cash."
            />

            <InputCard
              label="Holding Period"
              icon={<Calendar size={22} />}
              value={years}
              setter={setYears}
              unit="Years"
              min={1}
              max={30}
              step={1}
              tooltip="How many years you intend to keep the property before selling."
            />
          </section>

          <section style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
            <div style={mainProfitCardStyle}>
              <p style={{ fontSize: '12px', opacity: 0.9, textTransform: 'uppercase', fontWeight: '900' }}>Estimated Total Profit</p>
              <h2 style={{ fontSize: isMobile ? '40px' : '64px', fontWeight: '900', margin: '5px 0' }}>
                ${Math.round(stats.totalProfit).toLocaleString()}
              </h2>
              <div style={{ display: 'flex', gap: '20px' }}>
                <span style={{ color: '#4ade80', fontWeight: '900' }}>Total ROI: {stats.roi}%</span>
                <span style={{ opacity: 0.8 }}>Breakeven: {stats.breakeven} Years</span>
              </div>
            </div>

            <ExitStrategy years={years} price={price} growth={growth} mortgageRate={mortgageRate} downPayment={downPayment} />
            <StressTest currentRoi={stats.roi} years={years} />
            <SmartInsights roi={stats.roi} />

            {/* LIVE INFO PANEL */}
            <div style={{
              padding: '15px 25px', background: '#111', borderRadius: '30px',
              border: '1px solid #D4AF37', display: 'flex', justifyContent: 'space-between', alignItems: 'center'
            }}>
              <div>
                <p style={{ color: '#D4AF37', fontSize: '12px', fontWeight: '900', margin: 0 }}>{displayData.name.toUpperCase()}</p>
              </div>
              <div style={{ display: 'flex', gap: '25px' }}>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ color: '#999', fontSize: '9px', margin: 0 }}>VALUE</p>
                  <p style={{ fontSize: '16px', fontWeight: 'bold', color: '#2563eb' }}>${displayData.value.toLocaleString()}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ color: '#999', fontSize: '9px', margin: 0 }}>EQUITY</p>
                  <p style={{ fontSize: '16px', fontWeight: 'bold', color: '#D4AF37' }}>${displayData.equity.toLocaleString()}</p>
                </div>
              </div>
            </div>

            <div style={chartContainerStyle}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={chartData}
                  onMouseMove={(e) => { if (e.activePayload) setActiveData(e.activePayload[0].payload) }}
                  onMouseLeave={() => setActiveData(null)}
                  onTouchMove={(e) => { if (e.activePayload) setActiveData(e.activePayload[0].payload) }}
                  onTouchEnd={() => setActiveData(null)}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
                  <XAxis dataKey="name" hide={true} />
                  <Tooltip content={() => null} cursor={{ stroke: '#D4AF37', strokeWidth: 2 }} />
                  <Area type="monotone" dataKey="value" stroke="#2563eb" fill="#2563eb" fillOpacity={0.1} strokeWidth={2} />
                  <Area type="monotone" dataKey="equity" stroke="#D4AF37" fill="#D4AF37" fillOpacity={0.2} strokeWidth={3} />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <ResultCard label="Final Property Value" value={Math.round(stats.finalPrice)} color="#4ade80" />
              <ResultCard label="Net Monthly Cashflow" value={Math.round(stats.monthlyCashflow)} color="#fff" />
            </div>
          </section>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '20px', marginTop: '30px' }}>
          <ComparisonModule price={price} rent={rent} years={years} downPayment={downPayment} stats={stats} />
          <FinancialSummary totalProfit={stats.totalProfit} appreciation={stats.appreciation} netRent={stats.rent * (1 - tax / 100)} years={years} loan={price - stats.investedCapital} />
        </div>

        <div style={{ opacity: 0.4, fontSize: '11px', textAlign: 'center', margin: '40px 0' }}>
          <p>Analysis metrics are derived from U.S. national averages provided by the
            Federal Reserve Bank (FRED) and historical market data from the Census Bureau.</p>
        </div>

        <footer style={{ borderTop: '1px solid #111', padding: '60px 0', marginTop: '60px', textAlign: 'center' }}>
          <h3 style={{ color: '#fff', marginBottom: '15px', fontSize: '16px', fontWeight: '900' }}>INVESTORCORE PRO</h3>
          <p style={{ color: '#555', fontSize: '13px' }}>© 2026 Professional Investment Analysis Suite. All rights reserved.</p>
        </footer>
      </main>
      <ChatButton />
      <Analytics />
    </div>
  );
};

const btnStyle = (active, color) => ({
  backgroundColor: active ? color : '#111', border: `1px solid ${active ? color : '#222'}`,
  color: active ? '#fff' : '#666', padding: '12px 24px', borderRadius: '16px', cursor: 'pointer',
  display: 'flex', alignItems: 'center', gap: '10px', fontSize: '12px', fontWeight: 'bold', transition: '0.3s'
});

const shareBtnStyle = (copied) => ({
  backgroundColor: '#111', color: copied ? '#4ade80' : '#D4AF37', border: '1px solid #222',
  padding: '12px 20px', borderRadius: '16px', fontWeight: 'bold', cursor: 'pointer',
  display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', transition: '0.3s'
});

const syncBoxStyle = {
  display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px', padding: '15px 24px',
  backgroundColor: 'rgba(212, 175, 55, 0.05)', borderRadius: '24px', border: '1px solid rgba(212, 175, 55, 0.2)'
};

const mainProfitCardStyle = {
  backgroundColor: '#2563eb', padding: '30px', borderRadius: '40px', boxShadow: '0 20px 40px rgba(37, 99, 235, 0.2)'
};

const chartContainerStyle = {
  backgroundColor: '#111', padding: '20px', borderRadius: '40px', border: '1px solid #222', height: '320px'
};

export default App;