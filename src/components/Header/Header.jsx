import { useEffect, useState } from "react";
import "./Header.css";

function Header() {
  const [isLightTheme, setIsLightTheme] = useState(false);
  const [activeSection, setActiveSection] = useState("inicio");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { id: "inicio", label: "Início" },
    { id: "veiculos", label: "Veículos" },
    { id: "pos-venda", label: "Pós-Venda" },
    { id: "localizacao", label: "Localização" },
    { id: "contato", label: "Contato" },
  ];

  useEffect(() => {
    function handleScroll() {
      const scrollPosition = window.scrollY + 120;

      const lightSections = document.querySelectorAll(".light-section");
      let isOverLightSection = false;

      lightSections.forEach((section) => {
        const sectionTop = section.offsetTop;
        const sectionBottom = sectionTop + section.offsetHeight;

        if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
          isOverLightSection = true;
        }
      });

      setIsLightTheme(isOverLightSection);

      const sections = navItems
        .map((item) => document.getElementById(item.id))
        .filter(Boolean);

      let currentSection = "inicio";

      sections.forEach((section) => {
        const sectionTop = section.offsetTop - 160;

        if (window.scrollY >= sectionTop) {
          currentSection = section.id;
        }
      });

      setActiveSection(currentSection);
    }

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  function handleNavigation(sectionId) {
    setIsMenuOpen(false);

    if (sectionId === "inicio") {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

      return;
    }

    const section = document.getElementById(sectionId);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }

  return (
    <header className={`header ${isLightTheme ? "header--light" : "header--dark"}`}>
      <nav className="header__nav">
        <button
          className="header__brand"
          type="button"
          onClick={() => handleNavigation("inicio")}
          aria-label="Voltar para o início"
        >
          <span className="header__brand-name">VIAMAR</span>
          <span className="header__brand-divider" />
          <span className="header__brand-subtitle">Chevrolet</span>
        </button>

        <div className={`header__links ${isMenuOpen ? "header__links--open" : ""}`}>
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`header__link ${
                activeSection === item.id ? "header__link--active" : ""
              }`}
              onClick={() => handleNavigation(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <button
          className={`header__menu-button ${isMenuOpen ? "header__menu-button--open" : ""}`}
          type="button"
          onClick={() => setIsMenuOpen((currentValue) => !currentValue)}
          aria-label="Abrir menu"
        >
          <span />
          <span />
        </button>
      </nav>
    </header>
  );
}

export default Header;