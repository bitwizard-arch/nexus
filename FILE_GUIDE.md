# NEXUS File Reference Guide

This document lists the core files and directories in NEXUS and explains their role within the system.

| File / Path | Purpose | Key Dependencies |
| :--- | :--- | :--- |
| `README.md` | Primary project overview, quick start, feature list. | None |
| `docs/` | System architecture, beginner concepts, API specs, logs. | None |
| `src/App.tsx` | Main application router shell and layout composition. | `react-router-dom` |
| `src/main.tsx` | Entry point connecting React to the HTML DOM. | `react-dom` |
| `src/index.css` | Global Tailwind CSS styles and custom theme variables. | `@tailwindcss` |
| `src/components/Sidebar.tsx` | Navigation sidebar with routing links. | `lucide-react`, `react-router-dom` |
| `src/components/Header.tsx` | Top application banner with clock, search trigger, theme toggle. | `lucide-react` |
| `src/components/CommandPalette.tsx` | Keyboard modal (`Ctrl+K`) for global quick actions. | Custom React State |
| `src/modules/Dashboard/` | Main overview aggregation view. | All services & cards |
| `src/modules/Weather/` | Detailed weather intelligence view. | `services/weatherService.ts` |
| `src/modules/Earthquake/` | Live seismic monitoring dashboard. | `services/earthquakeService.ts` |
| `src/modules/Map/` | Interactive geographical mapping center. | `leaflet`, `react-leaflet` |
| `src/modules/News/` | Headlines and regional updates panel. | `services/newsService.ts` |
| `src/modules/Finance/` | Nepalese market overview and visualizer. | `services/financeService.ts` |
| `src/services/` | API query functions (`weatherService`, `earthquakeService`, etc.). | Standard Browser `fetch` |
| `src/store/ThemeContext.tsx` | Global theme management (Dark/Light persistence). | `React.createContext`, `localStorage` |
