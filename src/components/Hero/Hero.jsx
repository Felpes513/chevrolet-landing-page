import { useEffect, useState } from "react";
import chevroletLogo from "../../assets/chevrolet.png";
import "./Hero.css";

function Hero() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    function handleScroll() {
      const maxScroll = 620;
      const progress = Math.min(window.scrollY / maxScroll, 1);

      setScrollProgress(progress);
    }

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const rotateX = scrollProgress * 9;
  const rotateY = scrollProgress * -1.5;
  const rotateZ = scrollProgress * -0.4;

  const translateY = scrollProgress * -115;
  const scale = 1 - scrollProgress * 0.04;

  const shadowOpacity = 0.22 + scrollProgress * 0.22;
  const shadowBlur = 18 + scrollProgress * 18;
  const shadowScale = 1 + scrollProgress * 0.14;
  const shadowTranslateY = scrollProgress * 35;

  return (
    <section id="inicio" className="hero">
      <div className="hero__background" />
      <div className="hero__overlay" />

      <div className="hero__content">
        <div className="hero__logo-stage">
          <img
            src={chevroletLogo}
            alt="Chevrolet"
            className="hero__logo"
            style={{
              transform: `
                perspective(1200px)
                translateY(${translateY}px)
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
                rotateZ(${rotateZ}deg)
                scale(${scale})
              `,
            }}
          />

          <div
            className="hero__logo-shadow"
            style={{
              opacity: shadowOpacity,
              filter: `blur(${shadowBlur}px)`,
              transform: `
                translateX(-50%)
                translateY(${shadowTranslateY}px)
                scale(${shadowScale})
              `,
            }}
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;