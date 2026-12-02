import { useState, useEffect } from "react";
import "./scrollindicator.css";

function ScrollIndicator() {
  const [scrollPercentage, setScrollPercentage] = useState(0);

  function handleScrollIndicator() {
    let scroll = document.body.scrollTop || document.documentElement.scrollTop;
    let height =
      document.documentElement.scrollHeight -
      document.documentElement.clientHeight;

    let width = Math.floor((scroll / height) * 100);
    setScrollPercentage(width);
    console.log(scrollPercentage);
  }

  useEffect(() => {
    window.addEventListener("scroll", handleScrollIndicator);

    return () => {
      window.removeEventListener("scroll", () => {});
    };
  });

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
