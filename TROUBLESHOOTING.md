# NEXUS Troubleshooting Guide

This guide covers common errors encountered during development and deployment, along with step-by-step solutions.

---

## 1. CORS Errors (Cross-Origin Resource Sharing)
* **Symptom:** Browser console shows `Access to fetch at '...' from origin '...' has been blocked by CORS policy`.
* **Cause:** Browsers prevent frontend applications from reading responses from a server on a different domain unless that server explicitly permits it.
* **Solution:** For RSS feeds, route requests through a free CORS proxy or RSS JSON converter service. Ensure weather and earthquake endpoints permit cross-origin requests (Open-Meteo and USGS permit cross-origin access by default).

---

## 2. Map Not Displaying or Rendering Distorted Tiles
* **Symptom:** Leaflet map container appears gray, missing tiles, or broken layout.
* **Cause:** Leaflet CSS stylesheet was not imported into `index.html` or `index.css`, or the map container lacks explicit height styling (`height: 100%` or `h-96`).
* **Solution:** Ensure Leaflet CSS is loaded and give the map parent container explicit CSS dimensions in Tailwind.

---

## 3. LocalStorage Persistence Issues
* **Symptom:** Theme or user preferences reset when refreshing the browser page.
* **Cause:** State initialization is attempting to read `localStorage` before the DOM is loaded, or `JSON.stringify`/`JSON.parse` failed silently.
* **Solution:** Wrap `localStorage` reads in a `try...catch` block inside `useState` lazy initializers:
  ```typescript
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("nexus_theme") || "dark";
    } catch {
      return "dark";
    }
  });
  ```

---

## 4. Port Already in Use (Vite Development Server)
* **Symptom:** `Error: listen EADDRINUSE: address already in use :::5173`.
* **Cause:** Another local dev server instance is already running on port 5173.
* **Solution:** Either terminate the existing node process or run Vite on a different port: `npm run dev -- --port 5174`.
