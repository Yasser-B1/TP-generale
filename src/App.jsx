import { useState } from 'react'
import './styles/main.css'

function App() {
  const [count, setCount] = useState(0)

  return (

    <>    <section class="tm-status-banner">
      <div><strong>Statut Clinique :</strong> Accueil Ouvert • Urgences 24h/7j • Tanger</div>
      <div class="tm-emergency-box">
        <span class="tm-badge-danger">Cas Urgents : 2</span>
        <button class="tm-btn-primary tm-btn-sm">+1 Urgence</button>
      </div>
    </section>

    <section class="tm-kpi-grid">
      <article class="tm-kpi-card"><span>Médecins Actifs</span><strong>6</strong></article>
      <article class="tm-kpi-card"><span>Disponibles</span><strong class="text-teal">4</strong></article>
      <article class="tm-kpi-card"><span>Patients Orientés</span><strong class="text-amber">14</strong></article>
      <article class="tm-kpi-card"><span>RDV du Jour</span><strong class="text-blue">11</strong></article>
    </section>


  </>)
}

export default App
