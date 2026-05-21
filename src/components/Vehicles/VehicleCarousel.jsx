import { Link } from "react-router-dom";

function VehicleCarousel({ title, description, vehicles }) {
  return (
    <section className="vehicle-carousel">
      <div className="vehicle-carousel__header">
        <div>
          <span>{title}</span>
          <h3>{description}</h3>
        </div>

        <div className="vehicle-carousel__hint">Arraste para ver mais</div>
      </div>

      <div className="vehicle-carousel__track">
        {vehicles.map((vehicle) => (
          <article className="vehicle-card" key={vehicle.name}>
            <div className="vehicle-card__image-wrapper">
              <img
                src={vehicle.image}
                alt={vehicle.name}
                className="vehicle-card__image"
              />
            </div>

            <div className="vehicle-card__content">
              <span>{vehicle.category}</span>

              <h4>{vehicle.name}</h4>

              <p>{vehicle.description}</p>

              {vehicle.link ? (
                <Link to={vehicle.link}>Conhecer modelo</Link>
              ) : (
                <button type="button">Conhecer modelo</button>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default VehicleCarousel;