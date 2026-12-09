import avatar from '../assets/avatar.svg'

const profile = {
  name: 'Andreu Sempere',
  role: 'Desarrollador web junior',
  phrase: 'Me gusta crear aplicaciones y websites que sean funcionales y atractivas.',
}

function Hero() {
  return (
    <section id="inicio" className="pt-5 mt-5 pb-5">
      <div className="container">
        <div className="row align-items-center justify-content-center g-4">
          <div className="col-12 col-md-4 text-center">
            <img
              src={avatar}
              alt={`Foto de perfil de ${profile.name}`}
              className="img-fluid rounded-circle border border-4 border-primary shadow"
              width="220"
              height="220"
            />
          </div>
          <div className="col-12 col-md-8 text-center text-md-start">
            <p className="text-primary fw-semibold text-uppercase mb-1">{profile.role}</p>
            <h1 className="display-4 fw-bold">{profile.name}</h1>
            <p className="lead text-body-secondary">{profile.phrase}</p>
            <a href="#proyectos" className="btn btn-primary me-2">Ver proyectos</a>
            <a href="#contacto" className="btn btn-outline-primary">Contactar</a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
