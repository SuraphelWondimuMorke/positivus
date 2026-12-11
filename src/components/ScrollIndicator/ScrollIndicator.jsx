import { useState, useEffect } from "react";
import "./scrollindicator.css";

function ScrollIndicator() {
  const [scrollPercentage, setScrollPercentage] = useState(0);

  function handleScrollIndicator() {
    let scroll = document.body.scrollTop || document.documentElement.scrollTop;
    let height =
      document.documentElement.scrollHeight -
      document.documentElement.clientHeight;

    let width = height > 0 ? Math.floor((scroll / height) * 100) : 0;
    setScrollPercentage(width);
  }

  useEffect(() => {
    window.addEventListener("scroll", handleScrollIndicator, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScrollIndicator);
    };
  }, []);

  return (
    <div className="indicator-container">
      <div
        className="indicator"
        style={{ width: `${scrollPercentage}%` }}
      ></div>
    </div>
  );
}

export default ScrollIndicator;
