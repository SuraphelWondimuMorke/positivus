import analyticsImage from "../../assets/cardImages/undraw_analytics_6mru.svg";
import clickInteractionImage from "../../assets/cardImages/undraw_click-interaction_r772.svg";
import creativeDesignerImage from "../../assets/cardImages/undraw_creative-designer_sctu.svg";
import messageSentImage from "../../assets/cardImages/undraw_message-sent_iyz6.svg";
import socialMediaImage from "../../assets/cardImages/undraw_social-media_25ev.svg";
import webSearchImage from "../../assets/cardImages/undraw_web-search_7oif.svg";
import "./services.css";

function Services() {
  return (
    <div className="services-container">
      <div className="service-header">
        <h3>Services</h3>
        <p>
          At our digital marketing agency, we offer a range of services to{" "}
          <br />
          help businesses grow and succeed online. These services include:
        </p>
      </div>
      <div className="card-container">
        <div className="card" id=" first">
          <div className="text">
            <h5>
              Search Engine <br /> Optimization
            </h5>
            <span>
              <span className="learn-more-icon" aria-hidden="true">↗</span> learn more
            </span>
          </div>

          <img src={webSearchImage} alt="" loading="lazy" decoding="async" />
        </div>
        <div className="card  " id="second">
          <div className="text">
            <h5>
              Pay per-click <br />
              Advertising
            </h5>
            <span>
              <span className="learn-more-icon" aria-hidden="true">↗</span> learn more
            </span>
          </div>

          <img src={clickInteractionImage} alt="" loading="lazy" decoding="async" />
        </div>
        <div className="card " id="third">
          <div className="text">
            <h5>
              Social media <br />
              Marketing
            </h5>
            <span>
              <span className="learn-more-icon" aria-hidden="true">↗</span> learn more
            </span>
          </div>

          <img src={socialMediaImage} alt="" loading="lazy" decoding="async" />
        </div>
        <div className="card " id="fourth">
          <div className="text">
            <h5>
              Email <br />
              Marketing
            </h5>
            <span>
              <span className="learn-more-icon" aria-hidden="true">↗</span> learn more
            </span>
          </div>

          <img src={messageSentImage} alt="" loading="lazy" decoding="async" />
        </div>
        <div className="card " id="fifth">
          <div className="text">
            <h5>
              Content <br />
              Creation
            </h5>
            <span>
              <span className="learn-more-icon" aria-hidden="true">↗</span> learn more
            </span>
          </div>

          <img src={creativeDesignerImage} alt="" loading="lazy" decoding="async" />
        </div>
        <div className="card " id="sixth">
          <div className="text">
            <h5>
              Analytics and <br />
              Tracking
            </h5>
            <span>
              <span className="learn-more-icon" aria-hidden="true">↗</span> learn more
            </span>
          </div>

          <img src={analyticsImage} alt="" loading="lazy" decoding="async" />
        </div>
      </div>
    </div>
  );
}

export default Services;
