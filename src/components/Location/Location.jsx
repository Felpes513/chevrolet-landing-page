import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./Location.css";

import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

function Location() {
  const units = [
    {
      name: "Viamar Chevrolet - São Bernardo do Campo",
      address:
        "Av. Pereira Barreto, 1380 - Baeta Neves - São Bernardo do Campo - SP",
      position: [-23.6932, -46.5487],
    },
    {
      name: "Viamar Chevrolet - Diadema",
      address:
        "Av. Fábio Eduardo Ramos Esquivel, 1178 - Centro - Diadema - SP",
      position: [-23.6867, -46.6195],
    },
    {
      name: "Viamar Chevrolet - Nações Unidas",
      address: "Av. das Nações Unidas, 22500 - Vila Gea - São Paulo - SP",
      position: [-23.6807, -46.7042],
    },
    {
      name: "Viamar Chevrolet - Morumbi",
      address: "Av. Giovanni Gronchi, 4100 - Morumbi - São Paulo - SP",
      position: [-23.6224, -46.7351],
    },
    {
      name: "Viamar Chevrolet - Anália Franco",
      address: "R. Eleonora Cintra, 530 - Jardim Analia Franco - São Paulo - SP",
      position: [-23.5587, -46.5622],
    },
    {
      name: "Viamar Chevrolet - Vila Prudente",
      address:
        "Av. Professor Luiz Ignácio Anhaia Mello, 2140 - Vila Prudente - São Paulo - SP",
      position: [-23.5873, -46.5817],
    },
  ];

  const mapCenter = [-23.637, -46.636];

  function openGoogleMaps(address) {
    const encodedAddress = encodeURIComponent(address);
    window.open(
      `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`,
      "_blank"
    );
  }

  return (
    <section id="localizacao" className="location light-section">
      <div className="location__container">
        <div className="location__intro">
          <span>LOCALIZAÇÃO</span>

          <h2>Encontre uma Viamar Chevrolet perto de você</h2>

          <p>
            Consulte nossas unidades autorizadas Chevrolet em São Paulo, ABC e
            região. Escolha uma loja e abra a rota diretamente no mapa.
          </p>
        </div>

        <div className="location__content">
          <div className="location__map-card">
            <MapContainer
              center={mapCenter}
              zoom={10}
              scrollWheelZoom={false}
              className="location__map"
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              {units.map((unit) => (
                <Marker key={unit.address} position={unit.position}>
                  <Popup>
                    <strong>{unit.name}</strong>
                    <br />
                    {unit.address}
                    <br />
                    <button
                      type="button"
                      className="location__popup-button"
                      onClick={() => openGoogleMaps(unit.address)}
                    >
                      Abrir rota
                    </button>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>

          <div className="location__units">
            {units.map((unit, index) => (
              <article className="location__unit-card" key={unit.address}>
                <div className="location__unit-number">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div>
                  <h3>{unit.name}</h3>
                  <p>{unit.address}</p>

                  <button
                    type="button"
                    onClick={() => openGoogleMaps(unit.address)}
                  >
                    Ver rota no mapa
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Location;