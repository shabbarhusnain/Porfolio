import React from 'react'
import "./firebase"; // Import and initialize Firebase
import ReactDOM from 'react-dom/client'
import App from './App.jsx' // Ensure this points to App.jsx
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode><App /></React.StrictMode>,
)