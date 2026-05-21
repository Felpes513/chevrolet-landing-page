import "./Footer.css";

import viamarChevroletLogo from "../../assets/viamar-chevrolet.png";

import facebookIcon from "../../assets/icons/facebook.png";
import instagramIcon from "../../assets/icons/instagram.png";
import linkedinIcon from "../../assets/icons/linkedin.png";
import youtubeIcon from "../../assets/icons/youtube.png";
import whatsappIcon from "../../assets/icons/whatsapp.png";
import phoneIcon from "../../assets/icons/phone.png";

function Footer() {
  const units = [
    {
      name: "São Bernardo do Campo",
      address: "Av. Pereira Barreto, 1380 - Baeta Neves",
      phones: [
        { label: "Atendimento", value: "(11) 4122-7100", type: "phone" },
        { label: "WhatsApp", value: "(11) 2100-6000", type: "whatsapp" },
      ],
    },
    {
      name: "Nações Unidas",
      address: "Av. das Nações Unidas, 22500 - Vila Gea",
      phones: [
        { label: "Atendimento", value: "(11) 5545-5000", type: "phone" },
        { label: "WhatsApp", value: "(11) 2100-6000", type: "whatsapp" },
      ],
    },
    {
      name: "Diadema",
      address: "Av. Fábio Eduardo Ramos Esquivel, 1178 - Centro",
      phones: [
        { label: "Atendimento", value: "(11) 4056-9000", type: "phone" },
        { label: "WhatsApp", value: "(11) 2100-6000", type: "whatsapp" },
      ],
    },
    {
      name: "Morumbi",
      address: "Av. Giovanni Gronchi, 4100 - Morumbi",
      phones: [
        { label: "Atendimento", value: "(11) 3746-4100", type: "phone" },
        { label: "WhatsApp", value: "(11) 2100-6000", type: "whatsapp" },
      ],
    },
    {
      name: "Anália Franco",
      address: "R. Eleonora Cintra, 530 - Jardim Anália Franco",
      phones: [{ label: "Atendimento", value: "(11) 2672-7600", type: "phone" }],
    },
    {
      name: "Anhaia Mello",
      address: "Av. Professor Luiz Ignácio Anhaia Mello, 2140 - Vila Prudente",
      phones: [
        { label: "Atendimento", value: "(11) 2100-6000", type: "phone" },
        { label: "WhatsApp", value: "(11) 2100-6000", type: "whatsapp" },
      ],
    },
  ];

  const socialLinks = [
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/company/viamargrupo/",
      icon: linkedinIcon,
    },
    {
      name: "Instagram",
      url: "https://www.instagram.com/viamar_chevrolet/?hl=pt-br",
      icon: instagramIcon,
    },
    {
      name: "YouTube",
      url: "https://www.youtube.com/user/ViamarChevrolet",
      icon: youtubeIcon,
    },
    {
      name: "Facebook",
      url: "https://www.facebook.com/ViamarChevroletOficial",
      icon: facebookIcon,
    },
  ];

  function getPhoneHref(phone) {
    const cleanNumber = phone.value.replace(/\D/g, "");

    if (phone.type === "whatsapp") {
      return `https://wa.me/55${cleanNumber}`;
    }

    return `tel:${cleanNumber}`;
  }

  function getPhoneIcon(type) {
    return type === "whatsapp" ? whatsappIcon : phoneIcon;
  }

  return (
    <footer id="contato" className="footer light-section">
      <div className="footer__container">
        <div className="footer__top">
          <div className="footer__brand">
            <img
              src={viamarChevroletLogo}
              alt="Viamar Chevrolet"
              className="footer__logo"
            />

            <p>
              Concessionária Chevrolet autorizada com unidades em São Paulo,
              ABC e região.
            </p>
          </div>

          <div className="footer__hours">
            <span>HORÁRIOS DE ATENDIMENTO</span>

            <div className="footer__hour-card">
              <strong>Vendas</strong>
              <p>Segunda a sexta das 8h00 às 19h00</p>
              <p>Sábado das 09h00 às 19h00</p>
            </div>

            <div className="footer__hour-card">
              <strong>Serviços</strong>
              <p>Segunda a sexta das 8h00 às 18h00</p>
              <p>Sábado das 08h00 às 12h00</p>
            </div>
          </div>
        </div>

        <div className="footer__units">
          {units.map((unit) => (
            <article className="footer__unit" key={unit.name}>
              <h3>{unit.name}</h3>
              <p className="footer__address">{unit.address}</p>

              <div className="footer__phones">
                {unit.phones.map((phone) => (
                  <a
                    key={`${unit.name}-${phone.label}`}
                    href={getPhoneHref(phone)}
                    target={phone.type === "whatsapp" ? "_blank" : undefined}
                    rel={phone.type === "whatsapp" ? "noreferrer" : undefined}
                  >
                    <span className="footer__phone-label">
                      <img src={getPhoneIcon(phone.type)} alt="" />
                      {phone.label}
                    </span>

                    <strong>{phone.value}</strong>
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="footer__bottom">
          <p>© 2026 Viamar Chevrolet. Todos os direitos reservados.</p>

          <div className="footer__socials">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                aria-label={social.name}
                title={social.name}
              >
                <img src={social.icon} alt={social.name} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;