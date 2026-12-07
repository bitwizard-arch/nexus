import { Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './store/ThemeContext'
import { ToastProvider } from './components/feedback/Toast'
import Layout from './components/Layout'
import Dashboard from './modules/Dashboard/Dashboard'
import Weather from './modules/Weather/Weather'
import Earthquake from './modules/Earthquake/Earthquake'
import Map from './modules/Map/Map'
import News from './modules/News/News'
import Finance from './modules/Finance/Finance'

function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="weather" element={<Weather />} />
            <Route path="earthquake" element={<Earthquake />} />
            <Route path="map" element={<Map />} />
            <Route path="news" element={<News />} />
            <Route path="finance" element={<Finance />} />
          </Route>
        </Routes>
      </ToastProvider>
    </ThemeProvider>
  )
}

export default App