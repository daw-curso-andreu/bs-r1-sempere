import ProjectCard from './ProjectCard'

const projects = [
  {
    id: 1,
    title: 'Tienda online',
    description: 'Maqueta responsive de una tienda con catálogo de productos y carrito.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    link: '#',
  },
  {
    id: 2,
    title: 'Lista de tareas',
    description: 'Aplicación para añadir, completar y borrar tareas con React.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Node.js'],
    link: '#',
  },
  {
    id: 3,
    title: 'Portafolio personal',
    description: 'Portafolio con proyectos, habilidades y experiencia.',
    tags: ['React', 'Bootstrap', 'Git'],
    link: '#',
  },
]

function Projects() {
  return (
    <section id="proyectos" className="py-5 bg-body-tertiary">
      <div className="container">
        <h2 className="text-center fw-bold mb-4">Proyectos</h2>
        <div className="row g-4">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
