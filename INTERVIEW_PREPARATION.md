# NEXUS Interview Preparation Guide

This guide prepares you to present NEXUS confidently during technical frontend interviews.

---

## 1. High-Level Pitch (30-Second Summary)
> "NEXUS is a live intelligence command center for Nepal built as a responsive React Single Page Application. It aggregates weather data, USGS seismic updates, interactive map overlays, news RSS headlines, and financial indicators into a unified interface. It was engineered entirely under a budget constraint of NPR 0 using free, public endpoints like Open-Meteo and OpenStreetMap, featuring dark-theme Tailwind styling and full TypeScript type safety."

---

## 2. Common Frontend Interview Questions & Responses

### Q1: Why did you choose Vite over Create React App (CRA)?
**Answer:** Vite uses native ES modules (ESM) during development, making server start-up and Hot Module Replacement (HMR) virtually instantaneous regardless of project size. Create React App bundles the entire project ahead of time using Webpack, which leads to significantly slower build and re-render times.

### Q2: How did you handle API calls and network reliability?
**Answer:** I created a dedicated `services/` layer that encapsulates all `fetch()` calls. Components never handle raw fetch endpoints directly. Each API request returns structured objects containing data, loading states, and error messages. Furthermore, I implemented geographic bounding filters for USGS earthquake data to restrict payloads to Nepal's coordinates (26°N–31°N, 80°E–89°E), minimizing bandwidth usage.

### Q3: How did you achieve zero budget (NPR 0) while displaying live data?
**Answer:** I leveraged open data initiatives: Open-Meteo for weather, USGS for seismic events, and OpenStreetMap for raster map tiles. To handle browser CORS restrictions on public RSS feeds, I routed queries through standard client-side transformations without needing paid backend hosting.

### Q4: How is state managed across NEXUS?
**Answer:** Global user preferences (such as light/dark mode and hidden dashboard widgets) are managed using React Context and persisted in `localStorage`. Feature data (such as current weather or seismic lists) is kept inside local component state using `useState` and populated via `useEffect` hooks. This prevents unnecessary app-wide re-renders.
