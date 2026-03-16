import './Hero.css';

function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-visual">
        <div className="hero-orb hero-orb-1"></div>
        <div className="hero-orb hero-orb-2"></div>
        <div className="hero-orb hero-orb-3"></div>
        <div className="hero-grid-lines"></div>
      </div>
      
      <div className="hero-content">
        <div className="hero-badge">
          <span className="pulse"></span>
          Investigación de Vanguardia
        </div>
        
        <h1 className="hero-title">
          Explorando el Futuro de la
          <span className="highlight"> Inteligencia Artificial</span>
        </h1>
        
        <p className="hero-subtitle">
          Descubre las últimas investigaciones, avances y tendencias en el campo 
          de la IA. Un espacio dedicado a la ciencia y la innovación tecnológica.
        </p>
        
        <div className="hero-stats">
          <div className="stat">
            <span className="stat-number">50+</span>
            <span className="stat-label">Investigaciones</span>
          </div>
          <div className="stat">
            <span className="stat-number">100+</span>
            <span className="stat-label">Investigadores</span>
          </div>
          <div className="stat">
            <span className="stat-number">10K+</span>
            <span className="stat-label">Lectores</span>
          </div>
        </div>
        
        <div className="hero-buttons">
          <a href="#investigaciones" className="btn btn-primary">
            <span>🔍</span> Explorar Investigaciones
          </a>
          <a href="#acerca" className="btn btn-secondary">
            Más Información
          </a>
        </div>
        
        <div className="hero-scroll">
          <span>Scroll para explorar</span>
          <div className="scroll-arrow"></div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
