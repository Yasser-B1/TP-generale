import { useState } from 'react'
import './styles/main.css'
import WaitingRoomDice from './components/clinic/WaitingRoomDice.jsx'
import Navbar from './components/layout/Navbar.jsx'
import Footer from './components/layout/Footer.jsx'
import ClinicStatusBanner from './components/clinic/ClinicStatusBanner.jsx'
import DoctorCard from './components/doctors/DoctorCard.jsx'

import ImageDocteur from './assets/logo-tmedicare.svg'

const initialDoctors = [
  {
    id: '1',
    avatar: ImageDocteur,
    name: 'Dr. Ayoub Ouzian',
    specialty: 'Tp',
    room: 'Box 1',
    fee: 350,
    isAvailable: true,
  },
  {
    id: '2',
    avatar: ImageDocteur,
    name: 'Dr. Sarah Bennani',
    specialty: 'Cardiologie',
    room: 'Box 2',
    fee: 450,
    isAvailable: true,
  },
  {
    id: '3',
    avatar: ImageDocteur,
    name: 'Dr. Mehdi Tazi',
    specialty: 'Pédiatrie',
    room: 'Box 3',
    fee: 300,
    isAvailable: true,
  },
  {
    id: '4',
    avatar: ImageDocteur,
    name: 'Dr. Leila Amrani',
    specialty: 'Dermatologie',
    room: 'Box 4',
    fee: 400,
    isAvailable: true,
  },
  {
    id: '5',
    avatar: ImageDocteur,
    name: 'Dr. Karim Benchekroun',
    specialty: 'Ophtalmologie',
    room: 'Box 5',
    fee: 350,
    isAvailable: false,
  },
  {
    id: '6',
    avatar: ImageDocteur,
    name: 'Dr. Nadia Fassi',
    specialty: 'Généraliste',
    room: 'Box 6',
    fee: 250,
    isAvailable: false,
  },
];

function App() {
  const [affichage, setAffichage] = useState(true);
  const [isNightShift, setIsNightShift] = useState(false);
  const [doctors, setDoctors] = useState(initialDoctors);

  const handleToggleAvailability = (id) => {
    setDoctors(prevDoctors =>
      prevDoctors.map(doc =>
        doc.id === id ? { ...doc, isAvailable: !doc.isAvailable } : doc
      )
    );
  };

  const activeCount = doctors.length;
  const availableCount = doctors.filter(doc => doc.isAvailable).length;

  return (
    <div className={`tm-app ${isNightShift ? 'night-shift' : ''}`} style={{ minHeight: '100vh', background: 'var(--tm-bg)', color: 'var(--tm-text)', transition: 'background 0.3s, color 0.3s' }}>
      <Navbar affichage={affichage} isNightShift={isNightShift} />
      
      <main className="tm-container">
        <ClinicStatusBanner />
        
        <div className="tm-toolbar" style={{ marginBottom: '1.25rem' }}>
          <button onClick={() => setAffichage(!affichage)} className="tm-btn-outline">
            Afficher/Masquer Horloge
          </button>
          <button onClick={() => setIsNightShift(!isNightShift)} className="tm-btn-outline">
            Mode Garde de Nuit ({isNightShift ? 'Actif' : 'Inactif'})
          </button>
        </div>

        <section className="tm-kpi-grid">
          <article className="tm-kpi-card"><span>Médecins Actifs</span><strong>{activeCount}</strong></article>
          <article className="tm-kpi-card"><span>Disponibles</span><strong className="text-teal">{availableCount}</strong></article>
          <article className="tm-kpi-card"><span>Patients Orientés</span><strong className="text-amber">14</strong></article>
          <article className="tm-kpi-card"><span>RDV du Jour</span><strong className="text-blue">11</strong></article>
        </section>

        <section className="tm-panel tm-panel-accent" style={{ marginBottom: '1.25rem' }}>
          <div className="tm-panel-header">
            <h2>Médecins Disponibles</h2>
          </div>
          <div className="tm-doctors-grid">
            {doctors.map(doctor => (
              <DoctorCard
                key={doctor.id}
                doctor={doctor}
                onToggleAvailability={handleToggleAvailability}
              />
            ))}
          </div>
        </section>

        <WaitingRoomDice />
      </main>

      <Footer />
    </div>
  )
}

export default App
