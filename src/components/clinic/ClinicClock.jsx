import { Component } from "react";
class ClinicClock extends Component {
    constructor(props){
        super(props);
          this.state = {
            currentTime: new Date(),
          };
          this.timerId = null;
}
   

render() {
  const formattedTime = this.state.currentTime.toLocaleTimeString('fr-FR');
  const shiftLabel = this.props.isNightShift ? 'Garde de Nuit' : 'Mode Jour';

  return (
    <div className="tm-clock">
      <strong>{formattedTime}</strong> 
      <a> </a>
      <button>{shiftLabel}</button>
    </div>
  );
}
componentDidMount() {
  console.log('ClinicClock monté');
  this.timerId = setInterval(() => {
    this.setState({ currentTime: new Date() });
  }, 1000);
}

componentDidUpdate(prevProps) {
  if (prevProps.isNightShift !== this.props.isNightShift) {
    document.title = this.props.isNightShift
      ? 'TMedicare — Garde de Nuit'
      : 'TMedicare — Mode Jour';
  }
}

componentWillUnmount() {
  clearInterval(this.timerId);
  console.log('ClinicClock démonté');
}
 }
export default ClinicClock;