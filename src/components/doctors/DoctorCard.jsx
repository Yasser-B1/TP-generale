function DoctorCard({ doctor, onToggleAvailability }) {
  return (
    <article className="tm-doctor-card">
      <div className="tm-doctor-top">
        <img
          src={doctor.avatar || '/doctor1.png'}
          alt={doctor.name}
          className="tm-avatar"
        />
        <div className="tm-doctor-info">
          <h3>{doctor.name}</h3>
          <p>{doctor.specialty} • {doctor.room || 'Non assigné'}</p>
          <span className="tm-fee">{doctor.fee} DH</span>
        </div>
      </div>
      <button className="tm-btn-outline">Basculer disponibilité</button>
    </article>
  );
}

export default DoctorCard;