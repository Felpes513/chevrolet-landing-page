import { useEffect, useState } from "react";
import "./CamaroIntro.css";

function CamaroIntro({ onComplete }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const duration = prefersReducedMotion ? 700 : 4400;

    document.body.style.overflow = "hidden";

    const timer = window.setTimeout(() => {
      setIsVisible(false);
      document.body.style.overflow = previousOverflow;
      onComplete();
    }, duration);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
    };
  }, [onComplete]);

  if (!isVisible) return null;

  return (
    <div className="camaro-intro" aria-hidden="true">
      <svg
        className="camaro-intro__animation"
        viewBox="0 0 1000 360"
        preserveAspectRatio="xMidYMid meet"
      >
        <line className="camaro-intro__line camaro-intro__line--left" x1="0" y1="180" x2="330" y2="180" />
        <line className="camaro-intro__line camaro-intro__line--right" x1="670" y1="180" x2="1000" y2="180" />

        <path
          className="camaro-intro__logo"
          pathLength="1"
          d="M330 180 L330 135 L425 135 L445 100 L555 100 L575 135 L670 135 L670 225 L575 225 L555 260 L445 260 L425 225 L330 225 Z"
        />
      </svg>
    </div>
  );
}

export default CamaroIntro;
