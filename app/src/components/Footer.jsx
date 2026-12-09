function Footer() {
  return (
    <footer className="bg-dark text-light py-4">
      <div className="container">
        {/* TODO: enlaces a redes y año actual */}
        <p className="text-center">© {new Date().getFullYear()} Andreu Sempere. Todos los derechos reservados.</p>
        <ul className="list-inline text-center mb-2">
        <li className="list-inline-item">
          <a className="link-light" href="https://github.com/AndreuSempere">GitHub</a>
        </li>
        <li className="list-inline-item">
          <a className="link-light" href="https://linkedin.com/in/andreu-sempere-mico-0bb3411a4 ">LinkedIn</a>
        </li>
      </ul>
      </div>
    </footer>
  )
}

export default Footer
