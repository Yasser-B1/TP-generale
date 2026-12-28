import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import Navbar from './components/layout/Navbar.jsx'
import Footer from './components/layout/Footer.jsx'
import './styles/main.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>

    <Navbar />
    <App />
    <Footer />
  </StrictMode>,
)
