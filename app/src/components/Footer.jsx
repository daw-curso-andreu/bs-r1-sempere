function Footer() {
  return (
    <footer className="bg-dark text-light py-4">
      <div className="container">
        {/* TODO: enlaces a redes y año actual */}
        <p className="text-center">© {new Date().getFullYear()} Andreu Sempere. Todos los derechos reservados.</p>
      </div>
    </footer>
  )
}

export default Footer
