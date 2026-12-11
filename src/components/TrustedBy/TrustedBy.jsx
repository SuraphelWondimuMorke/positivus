import amazonLogo from "../../assets/trustedby/amazon-small.png";
import hubspotLogo from "../../assets/trustedby/hubspot-logo-png-transparent-small.png";
import netflixLogo from "../../assets/trustedby/netflix-2-logo-png-transparent-small.png";
import zoomLogo from "../../assets/trustedby/zoom-4-logo-png-transparent-small.png";
import './index.css'

function TrustedBy() {
  return (
    <div className="trusted-by">
      <img src={amazonLogo} alt="Amazon" width="300" height="250" loading="lazy" decoding="async" />
      <img src={hubspotLogo} alt="HubSpot" width="300" height="87" loading="lazy" decoding="async" />
      <img src={netflixLogo} alt="Netflix" width="300" height="81" loading="lazy" decoding="async" />
      <img src={zoomLogo} alt="Zoom" width="300" height="300" loading="lazy" decoding="async" />
    </div>
  );
}

export default TrustedBy;
