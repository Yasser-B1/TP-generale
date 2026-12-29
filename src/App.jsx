import { useCallback, useEffect, useState } from 'react';
import './styles/main.css';
import WaitingRoomDice from './components/clinic/WaitingRoomDice.jsx';
import Navbar from './components/layout/Navbar.jsx';
import Footer from './components/layout/Footer.jsx';
import ClinicStatusBanner from './components/clinic/ClinicStatusBanner.jsx';
import DoctorList from './components/doctors/DoctorList.jsx';
import AppointmentForm from './components/appointments/AppointmentForm.jsx';
import AppointmentList from './components/appointments/AppoitmentList.jsx';
import {
  getDoctors,
  getAppointments,
  createAppointment,
  updateAppointmentStatus,
  deleteAppointment,
} from './services/api.js';

function App() {
  const [affichage, setAffichage] = useState(true);
  const [isNightShift, setIsNightShift] = useState(false);

  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [apiError, setApiError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchClinicData = useCallback(async () => {
    setIsLoading(true);
    setApiError('');
    try {
      const [doctorsData, appointmentsData] = await Promise.all([
        getDoctors(),
        getAppointments(),
      ]);
      setDoctors(doctorsData);
      setAppointments(appointmentsData);
    } catch (err) {
      setApiError(
        err instanceof Error
          ? err.message
          : 'Impossible de joindre le serveur API (http://localhost:5000).'
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    (async () => {
      setIsLoading(true);
      setApiError('');
      try {
        const [doctorsData, appointmentsData] = await Promise.all([
          getDoctors(),
          getAppointments(),
        ]);
        if (!active) return;
        setDoctors(doctorsData);
        setAppointments(appointmentsData);
      } catch (err) {
        if (!active) return;
        setApiError(
          err instanceof Error
            ? err.message
            : 'Impossible de joindre le serveur API (http://localhost:5000).'
        );
      } finally {
        if (active) setIsLoading(false);
      }
    })();

    return () => {
      active = false;
    };
  }, []);

  const handleToggleAvailability = (id) => {
    setDoctors((prevDoctors) =>
      prevDoctors.map((doc) =>
        doc.id === id ? { ...doc, isAvailable: !doc.isAvailable } : doc
      )
    );
  };

  const handleCreateAppointment = async (payload) => {
    setIsSubmitting(true);
    setApiError('');
    try {
      const created = await createAppointment(payload);
      setAppointments((prev) => [...prev, created]);
    } catch (err) {
      setApiError(
        err instanceof Error
          ? err.message
          : "Erreur lors de l'enregistrement du rendez-vous."
      );
      throw err;
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpdateStatus = async (id, status) => {
    setApiError('');
    try {
      const updated = await updateAppointmentStatus(id, status);
      setAppointments((prev) =>
        prev.map((apt) => (apt.id === id ? { ...apt, ...updated } : apt))
      );
    } catch (err) {
      setApiError(
        err instanceof Error
          ? err.message
          : 'Erreur lors de la mise à jour du rendez-vous.'
      );
    }
  };

  const handleDeleteAppointment = async (id) => {
    setApiError('');
    try {
      await deleteAppointment(id);
      setAppointments((prev) => prev.filter((apt) => apt.id !== id));
    } catch (err) {
      setApiError(
        err instanceof Error
          ? err.message
          : 'Erreur lors de la suppression du rendez-vous.'
      );
    }
  };

  const activeCount = doctors.length;
  const availableCount = doctors.filter((doc) => doc.isAvailable).length;
  const appointmentsCount = appointments.length;

  return (
    <div
      className={`tm-app ${isNightShift ? 'night-shift' : ''}`}
      style={{
        minHeight: '100vh',
        background: 'var(--tm-bg)',
        color: 'var(--tm-text)',
        transition: 'background 0.3s, color 0.3s',
      }}
    >
      <Navbar affichage={affichage} isNightShift={isNightShift} />

      <main className="tm-container">
        <ClinicStatusBanner />

        {apiError && (
          <div className="tm-alert-error" role="alert">
            <span>{apiError}</span>
            <button type="button" className="tm-btn-outline" onClick={fetchClinicData}>
              Réessayer
            </button>
          </div>
        )}

        <div className="tm-toolbar" style={{ marginBottom: '1.25rem' }}>
          <button
            type="button"
            onClick={() => setAffichage(!affichage)}
            className="tm-btn-outline"
          >
            Afficher/Masquer Horloge
          </button>
          <button
            type="button"
            onClick={() => setIsNightShift(!isNightShift)}
            className="tm-btn-outline"
          >
            Mode Garde de Nuit ({isNightShift ? 'Actif' : 'Inactif'})
          </button>
        </div>

        <section className="tm-kpi-grid">
          <article className="tm-kpi-card">
            <span>Médecins Actifs</span>
            <strong>{activeCount}</strong>
          </article>
          <article className="tm-kpi-card">
            <span>Disponibles</span>
            <strong className="text-teal">{availableCount}</strong>
          </article>
          <article className="tm-kpi-card">
            <span>Patients Orientés</span>
            <strong className="text-amber">14</strong>
          </article>
          <article className="tm-kpi-card">
            <span>RDV du Jour</span>
            <strong className="text-blue">{appointmentsCount}</strong>
          </article>
        </section>

        {isLoading ? (
          <div className="tm-panel">
            <p>Chargement des données depuis l&apos;API...</p>
          </div>
        ) : (
          <>
            <DoctorList
              doctors={doctors}
              onToggleAvailability={handleToggleAvailability}
            />

            <AppointmentForm
              doctors={doctors}
              onCreateAppointment={handleCreateAppointment}
              isSubmitting={isSubmitting}
            />

            <AppointmentList
              appointments={appointments}
              doctors={doctors}
              onCompleteAppointment={(id) => handleUpdateStatus(id, 'Terminé')}
              onDeleteAppointment={handleDeleteAppointment}
            />
          </>
        )}

        <WaitingRoomDice />
      </main>

      <Footer />
    </div>
  );
}

export default App;