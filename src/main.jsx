import React from 'react'
import ReactDOM from 'react-dom/client'
// We are importing from the root directory (one level up from src)
import App from '../medicine-checker.jsx' 

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)