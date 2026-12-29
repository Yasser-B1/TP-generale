import { useState } from 'react';

const CIN_REGEX = /^[A-Z]{1,2}[0-9]{4,6}$/i;
const PHONE_REGEX = /^(?:0[67]\d{8}|\+212[67]\d{8})$/;
const INSURANCE_OPTIONS = ['CNSS', 'CNOPS', 'Mutuelle', 'Sans'];

const INITIAL_FORM_DATA = {
  patientName: '',
  cin: '',
  phone: '',
  doctorId: '',
  date: '',
  insurance: 'CNSS',
  isUrgent: false,
  reason: '',
};

function AppointmentForm({ doctors = [], onCreateAppointment, isSubmitting = false }) {
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState({});

  const effectiveDoctorId =
    formData.doctorId || (doctors[0] ? String(doctors[0].id) : '');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const nextValue = type === 'checkbox' ? checked : value;

    setFormData((prev) => ({
      ...prev,
      [name]: nextValue,
    }));

    setErrors((prev) => {
      if (!prev[name]) return prev;
      const updated = { ...prev };
      delete updated[name];
      return updated;
    });
  };

  const validate = (values) => {
    const nextErrors = {};
    const trimmedName = values.patientName.trim();
    const normalizedCin = values.cin.trim().toUpperCase();
    const normalizedPhone = values.phone.replace(/[\s.-]/g, '');

    if (!trimmedName) {
      nextErrors.patientName = 'Le nom du patient est obligatoire.';
    } else if (trimmedName.length < 3) {
      nextErrors.patientName = 'Le nom doit contenir au moins 3 caractères.';
    }

    if (!normalizedCin) {
      nextErrors.cin = 'Le CIN est obligatoire.';
    } else if (!CIN_REGEX.test(normalizedCin)) {
      nextErrors.cin = 'Format CIN invalide (ex. : K458912 ou AB12345).';
    }

    if (!normalizedPhone) {
      nextErrors.phone = 'Le numéro de téléphone est obligatoire.';
    } else if (!PHONE_REGEX.test(normalizedPhone)) {
      nextErrors.phone = 'Utilisez un numéro 06/07 (10 chiffres) ou +2126/+2127.';
    }

    if (!values.doctorId) {
      nextErrors.doctorId = 'Veuillez sélectionner un médecin.';
    }

    if (!values.date) {
      nextErrors.date = 'La date et l’heure sont obligatoires.';
    } else if (new Date(values.date).getTime() <= Date.now()) {
      nextErrors.date = 'La date du rendez-vous doit être dans le futur.';
    }

    if (!INSURANCE_OPTIONS.includes(values.insurance)) {
      nextErrors.insurance = 'Veuillez choisir une couverture.';
    }

    return nextErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const valuesToValidate = { ...formData, doctorId: effectiveDoctorId };
    const validationErrors = validate(valuesToValidate);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const payload = {
      patientName: formData.patientName.trim(),
      cin: formData.cin.trim().toUpperCase(),
      phone: formData.phone.replace(/[\s.-]/g, ''),
      doctorId: effectiveDoctorId,
      date: formData.date,
      insurance: formData.insurance,
      isUrgent: Boolean(formData.isUrgent),
      reason: formData.reason.trim(),
      status: formData.isUrgent ? 'Urgent' : 'Confirmé',
    };

    try {
      await onCreateAppointment?.(payload);
      setFormData(INITIAL_FORM_DATA);
      setErrors({});
    } catch {
      // L'erreur API est gérée au niveau de App.jsx (bandeau .tm-alert-error)
    }
  };

  return (
    <section className="tm-panel tm-zone-5">
      <div className="tm-panel-header">
        <h2>Nouveau Rendez-vous</h2>
      </div>

      <form className="tm-form" onSubmit={handleSubmit} noValidate>
        <div className="tm-field">
          <label htmlFor="patientName">Nom du patient *</label>
          <input
            id="patientName"
            name="patientName"
            type="text"
            className="tm-input"
            value={formData.patientName}
            onChange={handleChange}
            placeholder="Ex. : Amine Alami"
          />
          {errors.patientName && <small className="tm-error">{errors.patientName}</small>}
        </div>

        <div className="tm-field">
          <label htmlFor="cin">CIN *</label>
          <input
            id="cin"
            name="cin"
            type="text"
            className="tm-input"
            value={formData.cin}
            onChange={handleChange}
            placeholder="Ex. : K458912"
          />
          {errors.cin && <small className="tm-error">{errors.cin}</small>}
        </div>

        <div className="tm-field">
          <label htmlFor="phone">Téléphone *</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            className="tm-input"
            value={formData.phone}
            onChange={handleChange}
            placeholder="0661234567 ou +212661234567"
          />
          {errors.phone && <small className="tm-error">{errors.phone}</small>}
        </div>

        <div className="tm-field">
          <label htmlFor="doctorId">Médecin *</label>
          <select
            id="doctorId"
            name="doctorId"
            className="tm-input"
            value={effectiveDoctorId}
            onChange={handleChange}
          >
            <option value="">-- Choisir un médecin --</option>
            {doctors.map((doctor) => (
              <option key={doctor.id} value={String(doctor.id)}>
                {doctor.name} ({doctor.specialty})
              </option>
            ))}
          </select>
          {errors.doctorId && <small className="tm-error">{errors.doctorId}</small>}
        </div>

        <div className="tm-field">
          <label htmlFor="date">Date et heure *</label>
          <input
            id="date"
            name="date"
            type="datetime-local"
            className="tm-input"
            value={formData.date}
            onChange={handleChange}
          />
          {errors.date && <small className="tm-error">{errors.date}</small>}
        </div>

        <fieldset className="tm-field">
          <legend>Couverture / Mutuelle</legend>
          <div className="tm-radio-group">
            {INSURANCE_OPTIONS.map((option) => (
              <label key={option} className="tm-radio-label">
                <input
                  type="radio"
                  name="insurance"
                  value={option}
                  checked={formData.insurance === option}
                  onChange={handleChange}
                />
                <span>{option}</span>
              </label>
            ))}
          </div>
          {errors.insurance && <small className="tm-error">{errors.insurance}</small>}
        </fieldset>

        <div className="tm-field">
          <label className="tm-checkbox-label">
            <input
              type="checkbox"
              name="isUrgent"
              checked={formData.isUrgent}onChange={handleChange}
            />
            <span>Rendez-vous urgent</span>
          </label>
        </div>

        <div className="tm-field">
          <label htmlFor="reason">Motif de consultation</label>
          <textarea
            id="reason"
            name="reason"
            rows={3}
            className="tm-input"
            value={formData.reason}
            onChange={handleChange}
            placeholder="Décrivez brièvement le motif..."
          />
        </div>

        <button type="submit" className="tm-btn" disabled={isSubmitting}>
          {isSubmitting ? 'Enregistrement...' : 'Enregistrer le rendez-vous'}
        </button>
      </form>
    </section>
  );
}

export default AppointmentForm;