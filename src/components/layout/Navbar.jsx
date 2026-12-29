import logo from "../../assets/logo-tmedicare.svg";
import ClinicClock from "../clinic/ClinicClock";
function Navbar({ affichage, isNightShift }){
    return(
        <>
          <header className="tm-navbar">
    <div className="tm-brand">
      <img src={logo} alt="Logo TMedicare" className="tm-logo" />
      <div>
        <h1 className="tm-brand-title">Tanger Medicare</h1>
        <span className="tm-brand-sub">TMedicare • Gestion Clinique</span>
      </div>
    </div>
    <nav className="tm-nav-links">
      <a href="#doctors" className="active">Médecins</a>
      <a href="#waiting">Salle d'attente</a>
      <a href="#appointments">Rendez-vous</a>
    </nav>
    <div className="tm-clock-widget">
      <span>{affichage ? <ClinicClock isNightShift={isNightShift} /> : null}</span>
    </div>
  </header>

        </>
    )
}
export default Navbar
