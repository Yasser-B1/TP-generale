const API_URL = 'http://localhost:5000';

export async function getDoctors() {
  const res = await fetch(`${API_URL}/doctors`);
  if (!res.ok) throw new Error('Erreur lors du chargement des médecins.');
  return res.json();
}

export async function createAppointment(payload) {
  const res = await fetch(`${API_URL}/appointments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error('Erreur lors de la création du rendez-vous.');
  return res.json();
}
// TODO (Dev B) : Compléter getAppointments(), updateAppointmentStatus(id, status) et deleteAppointment(id)

export async function getAppointments() {
  const res = await fetch(`${API_URL}/appointments`);
  if (!res.ok) throw new Error('Erreur lors du chargement des rendez-vous.');
  return res.json();
}
export async function updateAppointmentStatus(id, status) {
  const res = await fetch(`${API_URL}/appointments/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status }),
  });
  if (!res.ok) throw new Error('Erreur lors de la mise à jour du statut.');
  return res.json();
}

export async function deleteAppointment(id) {
  const res = await fetch(`${API_URL}/appointments/${id}`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error('Erreur lors de la suppression du rendez-vous.');
  return true;
}