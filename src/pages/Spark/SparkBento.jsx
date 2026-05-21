import "./SparkBento.css";

import sparkDetails from "../../assets/cars/eletricos/Spark/spark-details.png";
import sparkBack from "../../assets/cars/eletricos/Spark/spark-back.png";
import sparkEyes from "../../assets/cars/eletricos/Spark/spark-eyes.png";
import sparkWheels from "../../assets/cars/eletricos/Spark/spark-wheels.png";

function SparkBento() {
  const highlights = [
    {
      title: "Acabamento elegante e conforto superior",
      category: "Conforto",
    },
    {
      title: "Aparência robusta e irreverente",
      category: "Design",
    },
    {
      title: "Sistema de assistência avançada",
      category: "Segurança",
    },
    {
      title: "Câmeras de visão 360º",
      category: "Tecnologia",
    },
  ];

  const gallery = [
    {
      image: sparkBack,
      title: "Design traseiro marcante",
      description:
        "Linhas robustas, assinatura visual moderna e acabamento que reforça a personalidade do Spark EUV.",
      className: "spark-bento__item--large",
    },
    {
      image: sparkEyes,
      title: "Detalhes inteligentes",
      description:
        "Câmeras e sensores integrados para ampliar a percepção ao redor do veículo.",
      className: "spark-bento__item--medium",
    },
    {
      image: sparkDetails,
      title: "Frente com identidade Chevrolet",
      description:
        "Conjunto óptico moderno e visual frontal com presença forte.",
      className: "spark-bento__item--wide",
    },
    {
      image: sparkWheels,
      title: "Rodas com presença",
      description:
        "Design robusto, urbano e alinhado com a proposta elétrica do modelo.",
      className: "spark-bento__item--small",
    },
  ];

  return (
    <section className="spark-bento">
      <div className="spark-bento__container">
        <div className="spark-bento__highlights">
          {highlights.map((item) => (
            <article className="spark-bento__highlight" key={item.title}>
              <h3>{item.title}</h3>
              <span>{item.category}</span>
            </article>
          ))}
        </div>

        <div className="spark-bento__feature">
          <div className="spark-bento__feature-image">
            <img src={sparkDetails} alt="Detalhe frontal do Chevrolet Spark EUV" />
          </div>

          <div className="spark-bento__feature-content">
            <span>DESIGN E TECNOLOGIA</span>

            <h2>Compacto e robusto, elegante e irreverente</h2>

            <p>
              Disponível com visual marcante, o Spark EUV oferece uma experiência
              única para quem busca design, tecnologia e segurança em um SUV
              100% elétrico. Um modelo pensado para ressignificar a mobilidade
              urbana com personalidade.
            </p>
          </div>
        </div>
      </div>

      <div className="spark-gallery">
        <div className="spark-gallery__container">
          <div className="spark-gallery__intro">
            <span>GALERIA</span>
            <h2>O SUV elétrico para recarregar você</h2>
          </div>

          <div className="spark-gallery__grid">
            {gallery.map((item) => (
              <article
                className={`spark-bento__gallery-card ${item.className}`}
                key={item.title}
              >
                <img src={item.image} alt={item.title} />

                <div className="spark-bento__gallery-overlay">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default SparkBento;