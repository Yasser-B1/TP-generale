import { useState } from 'react';
import DoctorCard from './DoctorCard';

function DoctorList({ doctors, onToggleAvailability }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('Toutes');

  // Extraction des spécialités uniques pour les filtres
  const specialties = ['Toutes', ...new Set(doctors.map(d => d.specialty))];

  // Filtrage par nom et par spécialité
  const filteredDoctors = doctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialty = selectedSpecialty === 'Toutes' || doctor.specialty === selectedSpecialty;
    return matchesSearch && matchesSpecialty;
  });

  return (
    <div className="tm-panel tm-panel-accent">
      <div className="tm-panel-header">
        <h2>Annuaire des Médecins</h2>
      </div>

      <div className="tm-toolbar">
        <input
          type="text"
          placeholder="Rechercher par nom de médecin..."
          className="tm-input"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <div className="tm-filter-group">
          {specialties.map(spec => (
            <button
              key={spec}
              className={`tm-chip ${selectedSpecialty === spec ? 'active' : ''}`}
              onClick={() => setSelectedSpecialty(spec)}
            >
              {spec}
            </button>
          ))}
        </div>
      </div>

      {filteredDoctors.length > 0 ? (
        <div className="tm-doctors-grid">
          {filteredDoctors.map(doctor => (
            <DoctorCard
              key={doctor.id}
              doctor={doctor}
              onToggleAvailability={onToggleAvailability}
            />
          ))}
        </div>
      ) : (
        <div className="tm-empty-state">
          Aucun médecin ne correspond à votre recherche.
        </div>
      )}
    </div>
  );
}

export default DoctorList;
