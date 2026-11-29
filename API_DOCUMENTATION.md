# NEXUS External API Documentation

NEXUS uses free, publicly accessible APIs to gather real-time data. All sources follow open data policies and NPR 0 budget requirements.

---

## 1. Open-Meteo Weather API
* **Purpose:** Provides current weather conditions, hourly trends, and multi-day forecasts for Nepal coordinates.
* **Endpoint:** `https://api.open-meteo.com/v1/forecast`
* **Authentication:** None required (Free tier for non-commercial use).
* **Sample Parameters:**
  * `latitude`: e.g. `27.7172` (Kathmandu)
  * `longitude`: e.g. `85.3240`
  * `current_weather`: `true`
  * `hourly`: `temperature_2m,relative_humidity_2m,precipitation`
  * `daily`: `temperature_2m_max,temperature_2m_min`
* **Attribution:** Data provided by Open-Meteo.com under CC BY 4.0.

---

## 2. USGS Earthquake Hazards Program API
* **Purpose:** Provides live seismic event data worldwide.
* **Endpoint:** `https://earthquake.usgs.gov/fdsnws/event/1/query`
* **Format:** GeoJSON
* **Authentication:** None required (Public domain).
* **Filtering Strategy for Nepal:**
  * `minlatitude`: `26.0`
  * `maxlatitude`: `31.0`
  * `minlongitude`: `80.0`
  * `maxlongitude`: `89.0`
  * `format`: `geojson`
  * `orderby`: `time`

---

## 3. OpenStreetMap Tile Servers
* **Purpose:** Renders interactive map layers across Nepal.
* **Tile URL:** `https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png`
* **Usage Policy:** Requires user-agent header compliance and on-screen attribution.
* **Attribution Required:** `© OpenStreetMap contributors`

---

## 4. Public RSS Feeds & CORS Strategy
* **Purpose:** Aggregates public headlines from Nepalese news sources.
* **Access Strategy:** Direct client-side RSS requests can trigger CORS (Cross-Origin Resource Sharing) restrictions in browsers. NEXUS utilizes a public CORS proxy or RSS-to-JSON transformer service (`https://api.rss2json.com/v1/api.json`) to safely parse public feeds without server costs.

---

## 5. Nepalese Financial Data
* **Purpose:** Market summaries and financial indicators.
* **Data Policy:** Paid or restricted financial market feeds are strictly avoided. Curated public indicator sets and verified open summary sources are formatted cleanly and explicitly labeled as market summary indicators.
