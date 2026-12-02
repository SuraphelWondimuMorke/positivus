import amazonLogo from "../../assets/trustedby/amazon.png";
import hubspotLogo from "../../assets/trustedby/hubspot-logo-png-transparent.png";
import netflixLogo from "../../assets/trustedby/netflix-2-logo-png-transparent.png";
import zoomLogo from "../../assets/trustedby/zoom-4-logo-png-transparent.png";
import './index.css'

function TrustedBy() {
  return (
    <div className="trusted-by">
      <img src={amazonLogo} />
      <img src={hubspotLogo} />
      <img src={netflixLogo} />
      <img src={zoomLogo} />
    </div>
  );
}

export default TrustedBy;
