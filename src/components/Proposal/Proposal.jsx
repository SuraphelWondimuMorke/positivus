import Astro from '../../assets/undraw_astronaut_j6je.svg';
import './proposal.css'


function Proposal() {
  return (
    <div className="container">
        <div className="proposal-container">
      <div className="texts">
        <h5>Let's make things happen</h5>
        <p>
          Contact us today to learn more about how our digital <br />
          marketing services can help your business grow and <br />
          succeed online
        </p>
        <button>get your free proposal</button>
      </div>
      <div className="img"><img src={Astro} alt="" loading="lazy" decoding="async" /></div>
    </div>
    </div>
  );
}

export default Proposal;
