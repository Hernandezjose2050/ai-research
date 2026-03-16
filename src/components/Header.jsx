import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <span className="logo-icon">🤖</span>
          <span className="logo-text">AI Research Hub</span>
        </div>
        <nav className="nav">
          <a href="#inicio" className="nav-link">Inicio</a>
          <a href="#investigaciones" className="nav-link">Investigaciones</a>
          <a href="#acerca" className="nav-link">Acerca</a>
        </nav>
      </div>
    </header>
  );
}

export default Header;
