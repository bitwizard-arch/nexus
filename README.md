# NEXUS — Nepal's Live Intelligence Dashboard

> **Nepal, Connected Through Intelligence.**

NEXUS is a professional-grade, futuristic web intelligence dashboard designed to unify real-time environmental, geographical, news, and market data focused on Nepal into a single command center interface.

---

## Key Features

* **Weather Intelligence:** Real-time temperature, precipitation, humidity, hourly and multi-day forecasts for Nepalese cities powered by Open-Meteo.
* **Earthquake Monitoring:** Live earthquake telemetry filtered for the Nepal region using the USGS Earthquake API.
* **Interactive Nepal Map:** Responsive Leaflet map with geographical markers, layers, and interactive overlays.
* **News Intelligence:** Real-time headlines and categorization from Nepalese news RSS streams.
* **Financial Intelligence:** Market summaries and indicator tracking for Nepalese financial data (NEPSE).
* **Command Palette:** Keyboard-driven navigation (`Ctrl + K`) for instant module access and location search.
* **Customization & Persistence:** Light/Dark futuristic themes and customizable widget preferences saved to local storage.

---

## Technical Stack & Constraints

* **Frontend Framework:** React 18+ with Vite
* **Language:** TypeScript
* **Styling:** Tailwind CSS
* **Routing:** React Router v6
* **Mapping:** Leaflet & React-Leaflet
* **Data Visualization:** Recharts
* **Budget Target:** **NPR 0** (100% open-source, free APIs, zero paid dependencies)

---

## Project Structure

```text
nexus/
├── docs/                        # Architecture & Learning Documentation
│   ├── PROJECT_ARCHITECTURE.md
│   ├── BEGINNER_GUIDE.md
│   ├── FILE_GUIDE.md
│   ├── API_DOCUMENTATION.md
│   ├── DEVELOPMENT_LOG.md
│   ├── INTERVIEW_PREPARATION.md
│   └── TROUBLESHOOTING.md
├── src/                         # Application Source Code
│   ├── assets/                  # Graphics and Icons
│   ├── components/              # Reusable UI Components
│   ├── modules/                 # Feature Dashboards (Weather, Earthquake, Map, etc.)
│   ├── services/                # External API Connectors
│   ├── hooks/                   # Custom React Hooks
│   ├── store/                   # Preference & Theme State
│   ├── utils/                   # Helpers & Formatter Utilities
│   └── App.tsx                  # Root Application Shell
└── README.md
```

---

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/nexus.git
   cd nexus
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run local development server:
   ```bash
   npm run dev
   ```

---

## License

Open Source under the MIT License.
