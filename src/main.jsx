import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import Navbar from './components/layout/Navbar.jsx'
import Footer from './components/layout/Footer.jsx'
import ClinicStatusBanner from './components/clinic/ClinicStatusBanner.jsx'
import DoctorCard from './components/doctors/DoctorCard.jsx'
import './styles/main.css'


import ImageDocteur from './assets/logo-tmedicare.svg'
const testDoctor = {
  id: '1',
  avatar: ImageDocteur,
  name: 'Dr. Salma Benali',
  specialty: 'Cardiologie',
  room: 'Box 1',
  fee: 350,
};
createRoot(document.getElementById('root')).render(
  <StrictMode>

    <Navbar />
    <ClinicStatusBanner />
    <DoctorCard doctor={testDoctor} />
    <App />
    <Footer />
  </StrictMode>,
)
