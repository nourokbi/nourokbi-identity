import axiosIcon from "../assets/icons/axios.svg";
import herouiIcon from "../assets/icons/heroui.png";
import leafletIcon from "../assets/icons/leaflet-svgrepo-com.svg";
import neonIcon from "../assets/icons/neon-logomark-dark-color.svg";
import { TECH_ICONS } from "../data/techIcons";

function CustomIcon({ name }) {
  if (name === "__neon__")
    return (
      <img
        className="tech-pill-icon-img"
        src={neonIcon}
        alt="Neon"
        loading="lazy"
      />
    );

  if (name === "__jwt__")
    return (
      <svg viewBox="0 0 24 24" width="22" height="22">
        <path
          d="M10.63 2L9.3 6.5H7l1.92 1.4-.74 2.27L10.1 8.8l1.92 1.4-.74-2.27L13.2 6.5h-2.3L10.63 2z"
          fill="#FB015B"
        />
        <path
          d="M13.37 22l1.33-4.5H17l-1.92-1.4.74-2.27-1.92 1.37-1.92-1.37.74 2.27L10.8 17.5h2.3L13.37 22z"
          fill="#FB015B"
        />
        <path
          d="M2 13.37l4.5-1.33V9.8l1.4 1.92 2.27-.74-1.37 1.92 1.37 1.92-2.27-.74L6.5 15.8v-2.3L2 13.37z"
          fill="#00B9F1"
        />
        <path
          d="M22 10.63l-4.5 1.33V14.2l-1.4-1.92-2.27.74 1.37-1.92-1.37-1.92 2.27.74 1.4-1.92v2.3L22 10.63z"
          fill="#00B9F1"
        />
      </svg>
    );

  if (name === "__axios__")
    return (
      <img
        className="tech-pill-icon-img"
        src={axiosIcon}
        alt="Axios"
        loading="lazy"
      />
    );

  if (name === "__react__")
    return (
      <i
        className="devicon-react-original colored"
        style={{ fontSize: "1.25rem" }}
      />
    );

  if (name === "__leaflet__")
    return (
      <img
        className="tech-pill-icon-img"
        src={leafletIcon}
        alt="Leaflet"
        loading="lazy"
      />
    );

  if (name === "__chartjs__")
    return (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
        <path
          d="M12 2a10 10 0 100 20A10 10 0 0012 2z"
          fill="#FF6384"
          opacity="0.15"
        />
        <path d="M12 12L6.5 5.5A10 10 0 0112 2v10z" fill="#FF6384" />
        <path d="M12 12L20 8A10 10 0 0112 22V12z" fill="#36A2EB" />
        <path d="M12 12L6.5 18.5A10 10 0 012.1 9.5L12 12z" fill="#FFCE56" />
      </svg>
    );

  if (name === "__heroui__")
    return (
      <img
        className="tech-pill-icon-img"
        src={herouiIcon}
        alt="HeroUI"
        loading="lazy"
      />
    );

  return null;
}

export default function TechIcon({ name }) {
  const cls = TECH_ICONS[name];

  if (!cls) return <span className="tech-tag-name">{name}</span>;

  if (cls.startsWith("__"))
    return (
      <span className="tech-pill" title={name}>
        <CustomIcon name={cls} />
        <span className="tech-pill-label">{name}</span>
      </span>
    );

  return (
    <span className="tech-pill" title={name}>
      <i className={cls} />
      <span className="tech-pill-label">{name}</span>
    </span>
  );
}
