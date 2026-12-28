import logo from "../../assets/logo-tmedicare.svg";

function Navbar(){
    return(
        <>
          <header class="tm-navbar">
    <div class="tm-brand">
      <img src={logo} alt="Logo TMedicare" class="tm-logo" />
      <div>
        <h1 class="tm-brand-title">Tanger Medicare</h1>
        <span class="tm-brand-sub">TMedicare • Gestion Clinique</span>
      </div>
    </div>
    <nav class="tm-nav-links">
      <a href="#doctors" class="active">Médecins</a>
      <a href="#waiting">Salle d'attente</a>
      <a href="#appointments">Rendez-vous</a>
    </nav>
    <div class="tm-clock-widget">
      <span>17:04:22</span>
      <button class="tm-btn-shift">Mode Garde de Nuit</button>
    </div>
  </header>

        </>
    )
}
export default Navbar
