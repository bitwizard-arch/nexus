# NEXUS Beginner Developer Guide

Welcome to the beginner guide for NEXUS. This document breaks down the fundamental concepts used throughout this application.

## Core Concepts Explained

### 1. What is React?
React is a JavaScript library for building user interfaces. Instead of writing long standard HTML pages, React lets you break down the UI into smaller, reusable blocks called **Components**.

### 2. What is Vite?
Vite is a modern frontend development server. It compiles and bundles code extremely quickly during development and produces optimized build artifacts for production deployment.

### 3. What is TypeScript?
TypeScript adds static typing on top of JavaScript. It acts as an interactive safety assistant—notifying you if you pass incorrect data types (e.g., passing text where a number is expected).

### 4. What are Components and Props?
* **Component:** A JavaScript function that returns UI elements (JSX/TSX).
* **Props (Properties):** Arguments passed into a component from its parent component, allowing components to be dynamic and customizable.

```tsx
// Example Component receiving Props
function StatCard({ title, value }: { title: string; value: string }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p>{value}</p>
    </div>
  );
}
```

### 5. What is State and `useState`?
State represents memory within a component. When component state changes, React automatically updates the rendered UI on screen.

```tsx
const [city, setCity] = useState("Kathmandu");
```

### 6. What is `useEffect`?
`useEffect` allows a component to run side effects—such as fetching weather data from an external API when the page loads or when a search parameter changes.

### 7. What is React Router?
React Router enables navigation between different views (e.g., `/` for Main Dashboard, `/weather` for Weather Intelligence) without refreshing the entire browser page.

### 8. What is LocalStorage?
LocalStorage is built into every web browser. It stores key-value pairs (like user theme preferences) so that data persists even when the browser is closed or refreshed.
