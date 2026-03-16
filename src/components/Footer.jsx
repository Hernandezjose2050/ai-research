import './Footer.css';

function Footer() {
  return (
    <footer className="footer" id="acerca">
      <div className="footer-content">
        <div className="footer-brand">
          <span className="footer-logo">🤖 AI Research Hub</span>
          <p className="footer-description">
            Un espacio dedicado a difundir el conocimiento sobre inteligencia artificial
            y sus aplicaciones en el mundo real.
          </p>
        </div>
        <div className="footer-links">
          <h4>Enlaces</h4>
          <a href="#inicio">Inicio</a>
          <a href="#investigaciones">Investigaciones</a>
          <a href="#acerca">Acerca de</a>
        </div>
        <div className="footer-contact">
          <h4>Contacto</h4>
          <p>📧 info@airesearchhub.com</p>
          <p>📍 Universidad de IA</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2024 AI Research Hub. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}

export default Footer;
