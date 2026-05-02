# InvestorCore — Real Estate Investment Analysis Pro

InvestorCore is a high-end investment analysis tool designed for real estate professionals. It provides deep insights into property ROI, cash flow, and market stress scenarios with a premium, dark-themed interface.

## 🚀 Key Features
* **U.S. Market Integration:** Metrics aligned with U.S. Census Bureau and FRED (Federal Reserve) standards.
* **Dynamic ROI Calculation:** Real-time analysis of property appreciation and rental income.
* **Mortgage Stress Test:** Simulate rate hikes, rent drops, and market stagnation.
* **Smart Insights:** AI-driven market analysis based on current ROI performance.
* **PDF Export:** Professional one-click analysis reports (multi-page support).
* **Data Persistence:** Your latest calculations are saved locally.
* **One-Click Reset:** Quickly clear all inputs to start a new analysis.

## 💻 How to Use

### 1. Local Development
Ensure you have [Node.js](https://nodejs.org/) installed.
1. Extract the project files.
2. Open terminal in the project folder.
3. Run `npm install` to install dependencies.
4. Run `npm run dev` to start the local server.

### 2. Production Build (For Hosting)
To generate a production-ready version for your website:
1. Run `npm run build`.
2. Upload the contents of the newly created `/dist` folder to your web server.
3. The app is now live!

## 🛠 Tech Stack
* **Framework:** React 18+ (Vite)
* **Styling:** Tailwind CSS & Premium Custom Styles
* **Icons:** Lucide React
* **Charts:** Recharts
* **PDF Engine:** jsPDF & html2canvas