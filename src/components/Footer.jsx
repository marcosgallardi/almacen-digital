import { MapPin, Clock, Phone } from "lucide-react";
import { storeConfig } from "../data/config";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="contenedor footer__contenido">
        <span className="footer__marca">{storeConfig.storeName}</span>
        <div className="footer__datos">
          <span>
            <MapPin size={16} /> {storeConfig.address}
          </span>
          <span>
            <Clock size={16} /> {storeConfig.hours}
          </span>
          <span>
            <Phone size={16} /> Pedidos por WhatsApp
          </span>
        </div>
      </div>
    </footer>
  );
}
