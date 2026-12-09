import { useState, useEffect } from 'react'

const links = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#sobre-mi', label: 'Sobre mí' },
  { href: '#habilidades', label: 'Habilidades' },
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#contacto', label: 'Contacto' },
]

function Navbar() {
  const [theme, setTheme] = useState('light')

  // Bootstrap 5.3 cambia de tema leyendo data-bs-theme en <html>
  useEffect(() => {
    document.documentElement.setAttribute('data-bs-theme', theme)
  }, [theme])

  const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light')

  return (
    <header>
      <nav className="navbar navbar-expand-lg bg-body-tertiary fixed-top shadow-sm">
        <div className="container">
          <a className="navbar-brand fw-bold" href="#inicio">
            Mi Portfolio
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#menu-principal"
            aria-controls="menu-principal"
            aria-expanded="false"
            aria-label="Mostrar u ocultar el menú"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="menu-principal">
            <ul className="navbar-nav ms-auto">
              {links.map((link) => (
                <li className="nav-item" key={link.href}>
                  <a className="nav-link" href={link.href}>
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="nav-item">
                <button
                  type="button"
                  className="btn btn-outline-secondary btn-sm ms-lg-2"
                  onClick={toggleTheme}
                  aria-label={theme === 'light' ? 'Activar modo oscuro' : 'Activar modo claro'}
                >
                  <i className={`bi ${theme === 'light' ? 'bi-moon-stars-fill' : 'bi-sun-fill'}`}></i>
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
