import { useState } from 'react';
import DoctorCard from './DoctorCard';

function DoctorList({ doctors, onToggleAvailability }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('Toutes');

  const specialties = ['Toutes', ...new Set(doctors.map((d) => d.specialty))];

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedSpecialty('Toutes');
  };

  const filteredDoctors = doctors.filter((doctor) => {
    const matchesSearch = doctor.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesSpecialty =
      selectedSpecialty === 'Toutes' || doctor.specialty === selectedSpecialty;
    return matchesSearch && matchesSpecialty;
  });

  const toolbar = (
    <div className="tm-toolbar">
      <input
        type="text"
        placeholder="Rechercher par nom de médecin..."
        className="tm-input"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <div className="tm-filter-group">
        {specialties.map((spec) => (
          <button
            key={spec}
            type="button"
            className={`tm-chip ${selectedSpecialty === spec ? 'active' : ''}`}
            onClick={() => setSelectedSpecialty(spec)}
          >
            {spec}
          </button>
        ))}
      </div>
    </div>
  );

  // if
  if (filteredDoctors.length === 0) {
    return (
      <div className="tm-panel tm-panel-accent">
        <div className="tm-panel-header">
          <h2>Annuaire des Médecins</h2>
        </div>
        {toolbar}
        <div className="tm-empty-state">
          <p>Aucun médecin ne correspond à votre recherche.</p>
          <button type="button" onClick={handleResetFilters}>
            Réinitialiser les filtres
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="tm-panel tm-panel-accent">
      <div className="tm-panel-header">
        <h2>Annuaire des Médecins</h2>
      </div>
      {toolbar}

      <div className="tm-doctors-grid">
        {filteredDoctors.map((doctor) => (
          <div key={doctor.id} className="tm-doctor-wrapper">
            {/*  && */}
            {doctor.isEmergencyLead && (
              <span className="tm-badge-lead">Chef de Garde</span>
            )}

            <DoctorCard
              doctor={doctor}
              onToggleAvailability={onToggleAvailability}
            />

            {/*  ? : */}
            {doctor.isAvailable ? (
              <span className="tm-badge tm-badge--available">Disponible</span>
            ) : (
              <span className="tm-badge tm-badge--busy">En consultation</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default DoctorList;