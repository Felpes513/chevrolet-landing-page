import VehicleCarousel from "./VehicleCarousel";
import "./Vehicles.css";

import blazerEletrico from "../../assets/cars/eletricos/Blazer/blazer-carrossel.png";
import captivaEletrico from "../../assets/cars/eletricos/Captiva/captiva-carrossel.png";
import equinoxEletrico from "../../assets/cars/eletricos/Equinox/equinox-carrossel.png";
import sparkEletrico from "../../assets/cars/eletricos/Spark/spark-carrossel.png";

import trackerSuv from "../../assets/cars/suv/tracker/tracker-carrossel.png";
import tracker100Suv from "../../assets/cars/suv/tracker100/tracker100-carrossel.png";
import equinoxSuv from "../../assets/cars/suv/equinox/equinox-carrossel.png";
import spinSuv from "../../assets/cars/suv/spin/spin-carrossel.png";
import sonicSuv from "../../assets/cars/suv/sonic/sonic-carrossel.png";
import trailblazerSuv from "../../assets/cars/suv/traiblazer/traiblazer-carrossel.png";

import camaro from "../../assets/cars/esportivos/camaro/camaro-carrossel.png";

import onixHatch from "../../assets/cars/hatches-sedans/onix-hatch/onix-hatch-carrossel.png";
import onixSedan from "../../assets/cars/hatches-sedans/onix-sedan/onix-sedan-carrossel.png";

import montana from "../../assets/cars/picapes/montana/montana-carrossel.png";
import s10 from "../../assets/cars/picapes/s10/s10-carrossel.png";
import silverado from "../../assets/cars/picapes/silverado/silverado-carrossel.png";

function Vehicles() {
  const vehicleGroups = [
    {
      title: "Elétricos",
      description: "Tecnologia, eficiência e inovação Chevrolet.",
      vehicles: [
        {
          name: "Blazer EV",
          category: "Elétrico",
          description:
            "Design imponente com a nova experiência elétrica Chevrolet.",
          image: blazerEletrico,
        },
        {
          name: "Captiva EV",
          category: "Elétrico",
          description: "SUV elétrico com conforto, tecnologia e presença.",
          image: captivaEletrico,
        },
        {
          name: "Equinox EV",
          category: "Elétrico",
          description:
            "Sofisticação e eficiência para uma nova forma de dirigir.",
          image: equinoxEletrico,
        },
        {
          name: "Spark EV",
          category: "Elétrico",
          description: "Compacto, moderno e ideal para a mobilidade urbana.",
          image: sparkEletrico,
          link: "/veiculos/spark",
        },
      ],
    },
    {
      title: "SUVs",
      description: "Espaço, conforto e versatilidade para sua rotina.",
      vehicles: [
        {
          name: "Tracker",
          category: "SUV",
          description: "Tecnologia, segurança e design para todos os caminhos.",
          image: trackerSuv,
        },
        {
          name: "Tracker 100 anos",
          category: "SUV",
          description: "Uma versão especial com identidade Chevrolet marcante.",
          image: tracker100Suv,
        },
        {
          name: "Equinox",
          category: "SUV",
          description: "Conforto premium, performance e sofisticação.",
          image: equinoxSuv,
        },
        {
          name: "Spin",
          category: "SUV",
          description: "Espaço inteligente para família, trabalho e viagens.",
          image: spinSuv,
        },
        {
          name: "Sonic",
          category: "SUV",
          description: "Modelo versátil com personalidade urbana.",
          image: sonicSuv,
        },
        {
          name: "Trailblazer",
          category: "SUV",
          description: "Força, presença e capacidade para grandes trajetos.",
          image: trailblazerSuv,
        },
      ],
    },
    {
      title: "Esportivos",
      description: "Performance e emoção em cada detalhe.",
      vehicles: [
        {
          name: "Camaro",
          category: "Esportivo",
          description: "Ícone de potência, estilo e esportividade Chevrolet.",
          image: camaro,
          link: "/veiculos/camaro",
        },
      ],
    },
    {
      title: "Hatchs e Sedans",
      description: "Modelos práticos, modernos e econômicos.",
      vehicles: [
        {
          name: "Onix Hatch",
          category: "Hatch",
          description: "Conectividade, economia e design para o dia a dia.",
          image: onixHatch,
        },
        {
          name: "Onix Plus",
          category: "Sedan",
          description: "Espaço, conforto e tecnologia em um sedan completo.",
          image: onixSedan,
        },
      ],
    },
    {
      title: "Picapes",
      description: "Força, robustez e confiança para qualquer desafio.",
      vehicles: [
        {
          name: "Montana",
          category: "Picape",
          description: "Versatilidade urbana com capacidade de sobra.",
          image: montana,
        },
        {
          name: "S10",
          category: "Picape",
          description:
            "Robustez, tradição e desempenho para todos os terrenos.",
          image: s10,
        },
        {
          name: "Silverado",
          category: "Picape",
          description: "Grande porte, força e presença máxima.",
          image: silverado,
        },
      ],
    },
    {
      title: "Semi-novos",
      description: "Veículos selecionados com procedência e confiança.",
      vehicles: [
        {
          name: "Semi-novos Viamar",
          category: "Semi-novo",
          description:
            "Consulte nosso estoque de veículos Chevrolet semi-novos.",
          image: trackerSuv,
        },
        {
          name: "Oportunidades Chevrolet",
          category: "Semi-novo",
          description: "Modelos revisados e prontos para você dirigir.",
          image: onixHatch,
        },
        {
          name: "Estoque selecionado",
          category: "Semi-novo",
          description:
            "Condições especiais para trocar ou comprar seu Chevrolet.",
          image: montana,
        },
      ],
    },
  ];

  return (
    <section id="veiculos" className="vehicles light-section">
      <div className="vehicles__intro">
        <span>VEÍCULOS</span>

        <h2>Modelos Chevrolet para todos os momentos</h2>

        <p>
          Conheça a linha Chevrolet disponível na Viamar: elétricos, SUVs,
          esportivos, hatchs, sedans, picapes e semi-novos selecionados.
        </p>
      </div>

      <div className="vehicles__content">
        {vehicleGroups.map((group) => (
          <VehicleCarousel
            key={group.title}
            title={group.title}
            description={group.description}
            vehicles={group.vehicles}
          />
        ))}
      </div>
    </section>
  );
}

export default Vehicles;
