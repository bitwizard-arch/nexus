# NEXUS Architecture Specification

## System Overview

NEXUS is designed as a client-side Single Page Application (SPA). All business logic, state management, UI rendering, and external data transformations occur within the browser.

```
                  +-----------------------------------+
                  |           User Browser            |
                  |                                   |
                  |  +-----------------------------+  |
                  |  |      NEXUS UI Shell         |  |
                  |  |  (Sidebar / Navigation)     |  |
                  |  +--------------+--------------+  |
                  |                 |                 |
                  |  +--------------v--------------+  |
                  |  |       React Router          |  |
                  |  +--------------+--------------+  |
                  |                 |                 |
                  |     +-----------+-----------+     |
                  |     |                       |     |
                  |  +--v----------+         +--v--+  |
                  |  | Dashboard   |         | Map |  |
                  |  |  Modules    |         | View|  |
                  |  +------+------+         +--+--+  |
                  |         |                   |     |
                  +---------|-------------------|-----+
                            |                   |
                            v                   v
              +---------------------------------------+
              |           Services Layer              |
              |  (Weather, Earthquake, News, Finance) |
              +-------------------+-------------------+
                                  |
                                  v
              +---------------------------------------+
              |           External Free APIs          |
              | (Open-Meteo, USGS, OpenStreetMap, RSS)|
              +---------------------------------------+
```

## Architectural Design Principles

1. **Modularity:** Each feature (Weather, Earthquake, Map, News, Finance) is isolated inside `src/modules/`. Modules can render as full-page views or concise dashboard widgets.
2. **Separation of Concerns:** Component UI code never calls `fetch()` directly. All external network interactions are handled by dedicated modules in `src/services/`.
3. **Budget Guarantee (NPR 0):** Architecture relies strictly on public endpoints and open-source packages. No API keys or paid tiers are required.
4. **Resilient Data Flow:** Every API request features structured loading, error, and fallback states. If an external API is down, the rest of the application remains functional.
5. **State Management:** Light global UI state (Theme, Layout Settings) uses React Context and syncs automatically with `localStorage`. Feature data stays within local module state.
