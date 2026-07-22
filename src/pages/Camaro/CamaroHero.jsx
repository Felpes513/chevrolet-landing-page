import { useState } from "react";
import "./CamaroHero.css";

import camaroOrange from "../../assets/cars/esportivos/camaro/hero/camaro-orange-hero.jpg";
import camaroRed from "../../assets/cars/esportivos/camaro/hero/camaro-red-hero.jpg";
import camaroWhite from "../../assets/cars/esportivos/camaro/hero/camaro-white-hero3.jpg";
import camaroBlue from "../../assets/cars/esportivos/camaro/hero/camaro-blue-hero.jpg";
import camaroBlack from "../../assets/cars/esportivos/camaro/hero/camaro-black-hero.jpg";
import camaroGray from "../../assets/cars/esportivos/camaro/hero/camaro-gray-hero.jpg";

function CamaroHero() {
const colors = [
  {
    id: "orange",
    name: "Laranja Sunset",
    image: camaroOrange,
    swatch: "#e95a2a",
    position: "center center",
    scale: 1,
    translateX: "0px",
    translateY: "0px",
  },
  {
    id: "red",
    name: "Vermelho Radiant",
    image: camaroRed,
    swatch: "#9d1116",
    position: "center center",
    scale: 1,
    translateX: "0px",
    translateY: "0px",
  },
  {
    id: "white",
    name: "Branco Summit",
    image: camaroWhite,
    swatch: "#f2f2f0",
    position: "center center",
    scale: 1,
    translateX: "0px",
    translateY: "0px",
  },
  {
    id: "blue",
    name: "Azul Egípcio",
    image: camaroBlue,
    swatch: "#1f3f8f",
    position: "center center",
    scale: 1,
    translateX: "0px",
    translateY: "0px",
  },
  {
    id: "black",
    name: "Preto Global",
    image: camaroBlack,
    swatch: "#101412",
    position: "center center",
    scale: 1,
    translateX: "0px",
    translateY: "0px",
  },
  {
    id: "gray",
    name: "Cinza Topázio",
    image: camaroGray,
    swatch: "#687277",
    position: "center center",
    scale: 1,
    translateX: "0px",
    translateY: "0px",
  },
];

  const [selectedColor, setSelectedColor] = useState(colors[0]);

  return (
    <section className="camaro-hero">

      <div className="camaro-hero__media">
        <img
          key={selectedColor.id}
          src={selectedColor.image}
          alt={`Chevrolet Camaro SS na cor ${selectedColor.name}`}
          className="camaro-hero__image"
          style={{
            objectPosition: selectedColor.position,
            transform: `
              translate(${selectedColor.translateX}, ${selectedColor.translateY})
              scale(${selectedColor.scale})
            `,
          }}
        />
      </div>

      <div className="camaro-hero__bottom">
        <div className="camaro-hero__bottom-inner">
          <div className="camaro-hero__selected-color">
            <span>Cor selecionada</span>
            <strong>{selectedColor.name}</strong>
          </div>

          <div
            className="camaro-hero__colors"
            aria-label="Selecionar cor do Camaro"
          >
            {colors.map((color) => (
              <button
                key={color.id}
                type="button"
                className={`camaro-hero__color-button ${
                  selectedColor.id === color.id
                    ? "camaro-hero__color-button--active"
                    : ""
                }`}
                style={{ "--color": color.swatch }}
                onClick={() => setSelectedColor(color)}
                aria-label={`Selecionar cor ${color.name}`}
                title={color.name}
              />
            ))}
          </div>

          <div className="camaro-hero__actions">
            <a href="#proposta" className="camaro-hero__primary-button">
              Comprar online
            </a>

            <a
              href="https://wa.me/551121006000"
              target="_blank"
              rel="noreferrer"
              className="camaro-hero__link-button"
            >
              Solicitar contato
            </a>
          </div>
        </div>
      </div>

      <div className="camaro-hero__features">
        <article>
          <h3>Motor 6.2L V8</h3>
          <span>Performance</span>
        </article>

        <article>
          <h3>Versão cupê ou conversível</h3>
          <span>Design</span>
        </article>

        <article>
          <h3>Projeção no para-brisa</h3>
          <span>Tecnologia</span>
        </article>

        <article>
          <h3>8 airbags</h3>
          <span>Segurança</span>
        </article>
      </div>
    </section>
  );
}

export default CamaroHero;