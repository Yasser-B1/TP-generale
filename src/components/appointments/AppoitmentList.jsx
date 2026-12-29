function AppointmentList({
  appointments = [],
  doctors = [],
  onCompleteAppointment,
  onDeleteAppointment,
}) {
  const doctorMap = new Map(doctors.map((doc) => [String(doc.id), doc]));

  const handleDeleteClick = (apt) => {
    const confirmed = window.confirm(
      `Supprimer le rendez-vous de ${apt.patientName} ?`
    );
    if (!confirmed) return;
    onDeleteAppointment?.(apt.id);
  };

  if (appointments.length === 0) {
    return (
      <section className="tm-panel tm-zone-6">
        <div className="tm-panel-header">
          <h2>Liste des Rendez-vous</h2>
        </div>
        <div className="tm-empty-state">
          <p>Aucun rendez-vous enregistré pour le moment.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="tm-panel tm-zone-6">
      <div className="tm-panel-header">
        <h2>Liste des Rendez-vous ({appointments.length})</h2>
      </div>

      <div className="tm-appointments-list">
        {appointments.map((apt) => {
          const doctor = doctorMap.get(String(apt.doctorId));
          const isCompleted = apt.status === 'Terminé';

          return (
            <article key={apt.id} className="tm-appointment-card">
              <div className="tm-appointment-main">
                <div className="tm-appointment-header">
                  <strong>{apt.patientName}</strong>
                  <span
                    className={`tm-badge ${
                      isCompleted
                        ? 'tm-badge--done'
                        : apt.isUrgent
                          ? 'tm-badge--urgent'
                          : 'tm-badge--confirmed'
                    }`}
                  >
                    {apt.status || 'Confirmé'}
                  </span>
                </div>

                <p className="tm-appointment-meta">
                  CIN: {apt.cin} · Tél: {apt.phone} · Couverture: {apt.insurance}
                </p>

                <p className="tm-appointment-doctor">
                  Médecin: {doctor ? `${doctor.name} (${doctor.specialty})` : `ID #${apt.doctorId}`}
                  {apt.date ? ` · ${apt.date.replace('T', ' ')}` : ''}
                </p>

                {apt.reason && (
                  <p className="tm-appointment-reason">Motif: {apt.reason}</p>
                )}
              </div>

              <div className="tm-appointment-actions">
                <button
                  type="button"
                  className="tm-btn-outline"
                  disabled={isCompleted}
                  onClick={() => onCompleteAppointment?.(apt.id)}
                >
                  ✓ Terminer
                </button>
                <button
                  type="button"
                  className="tm-btn-danger"
                  onClick={() => handleDeleteClick(apt)}
                >
                  ✕ Supprimer
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default AppointmentList;