import heroImage from "../../assets/undraw_online-ad_703t.svg";
import "./hero.css";
import spin from "../../assets/spin-small.png";

function Hero() {
  return (
    <div id="home" className="hero">
      <img className="spin" src={spin} alt="" />
      <div className="hero-content">
        <h1>
          Navigating the <br /> <span>digital</span> landscape <br />
          for success
        </h1>
        <p>
          Our digital marketing agency helps businesses <br />
          grow and succees online through a range of <br />
          services including SEO,PPC,social media marketing, <br />
          and content creation
        </p>

        <button>Book a consultation</button>
      </div>
      <div className="hero-image">
        <img
          src={heroImage}
          alt="Online advertising illustration"
          fetchPriority="high"
          decoding="async"
        />
      </div>
    </div>
  );
}

export default Hero;
