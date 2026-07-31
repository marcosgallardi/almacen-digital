import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero">
      <div className="contenedor hero__contenido">
        <div className="hero__texto">
          <span className="hero__eyebrow">Hoy en el almacén</span>
          <h1 className="hero__titulo">
            OFERTAS
            <br />
            DE LA SEMANA
          </h1>
          <p className="hero__bajada">
            Elegí tus productos, armá el carrito y confirmá el pedido por WhatsApp.
            Sin vueltas, como comprarle al almacén de la esquina a un excelente precio pero te llega a tu casa.
            Envio gratis a partir de 50.000 pesos.
          </p>
        </div>
        <div className="hero__cartel" aria-hidden="true">
          <span className="hero__cartel-desde">desde</span>
          <span className="hero__cartel-precio">30%</span>
          <span className="hero__cartel-off">OFF</span>
        </div>
      </div>
    </section>
  );
}
