import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './app.jsx'
import './index.css'
import './style.css'

// Note: We check for 'app' (default in vanilla Vite) or 'root' (default in React Vite)
const rootElement = document.getElementById('app') || document.getElementById('root')

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
