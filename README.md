<div align="center">
  <h1>🚚 Supply Chain Tracker</h1>
  <p>Real-time supply chain monitoring dashboard with live KPIs and alerts</p>

  ![Next.js](https://img.shields.io/badge/Next.js_14-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
  ![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
  ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
  ![Recharts](https://img.shields.io/badge/Recharts-FF6B6B?style=for-the-badge&logo=react&logoColor=white)
  ![License](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)
</div>

## 📸 Screenshot

<div align="center">
  <img src="./docs/preview.png" alt="Supply Chain Command Center" width="100%"/>
  <p><em>Supply Chain Command Center — KPIs ao vivo, alertas e scorecard de fornecedores</em></p>
</div>

## ✨ Features
- 📡 **Live KPI Monitoring** — 6 supply chain KPIs updating every 3 seconds (simulated real-time)
- 🚨 **Alert System** — CRITICAL/WARNING/INFO alerts with one-click dismiss
- 📈 **Trend Charts** — Rolling time-series for OTIF, Fill Rate, and Perfect Order Rate
- 🏭 **Supplier Scorecard** — Fill rate, on-time delivery, and risk classification per supplier
- 🌙 **Dark Command Center UI** — Professional monitoring dashboard aesthetic
- 🇧🇷 **Brazilian suppliers** — Mix of BR and international supply chain partners

## 📊 KPIs Monitored
| KPI | Target | Description |
|---|---|---|
| On-Time In-Full (OTIF) | > 95% | Orders delivered on time and complete |
| Inventory Turnover | > 8x | Inventory rotation frequency |
| Supplier Fill Rate | > 98% | % of ordered qty actually delivered |
| Order Cycle Time | < 5 days | Average order-to-delivery days |
| Stock-Out Events | 0 | Number of active stock-out occurrences |
| Perfect Order Rate | > 90% | Orders with zero defects |

## 🚀 Getting Started
```bash
git clone https://github.com/TargaryenAG/supply-chain-tracker.git
cd supply-chain-tracker
npm install
npm run dev
```

## 📄 License
MIT © Nathan Andrade
