import "./SparkPage.css";
import sparkImage from "../../assets/cars/eletricos/Spark/spark.png";
import SparkBento from "./SparkBento";

function SparkPage() {
  return (
    <main className="spark-page">
      <section className="spark-hero">
        <img
          src={sparkImage}
          alt=""
          className="spark-hero__image-backdrop"
          aria-hidden="true"
        />

        <img
          src={sparkImage}
          alt="Chevrolet Spark EUV"
          className="spark-hero__image"
        />

        <div className="spark-hero__overlay" />
        <div className="spark-hero__grain" />

        <div className="spark-hero__container">
          <div className="spark-hero__bottom">
            <div className="spark-hero__content">
              <h1 className="spark-hero__title">
                Spark <span className="spark-hero__title-accent">EUV</span>
              </h1>

              <p className="spark-hero__description">
                Compacto, moderno e 100% elétrico. Uma nova proposta de
                mobilidade urbana com tecnologia e visual marcante.
              </p>

              <div className="spark-hero__actions">
                <a
                  href="#proposta"
                  className="spark-hero__button spark-hero__button--primary"
                >
                  Solicitar proposta
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14M13 5l7 7-7 7" />
                  </svg>
                </a>

                <a
                  href="https://wa.me/551121006000"
                  target="_blank"
                  rel="noreferrer"
                  className="spark-hero__button spark-hero__button--secondary"
                >
                  Falar com consultor
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SparkBento />
    </main>
  );
}

export default SparkPage;