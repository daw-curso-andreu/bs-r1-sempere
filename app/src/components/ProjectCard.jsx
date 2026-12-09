function ProjectCard({ project }) {
  return (
    <div className="col-12 col-md-6 col-lg-4">
      <div className="card h-100 shadow-sm">
        <div className="card-body d-flex flex-column">
          <h3 className="card-title h5">{project.title}</h3>
          <p className="card-text">{project.description}</p>
          <div className="mb-3">
            {project.tags.map((tag) => (
              <span className="badge text-bg-primary me-1" key={tag}>
                {tag}
              </span>
            ))}
          </div>
          <a href={project.link} className="btn btn-outline-primary mt-auto">
            Ver proyecto
          </a>
        </div>
      </div>
    </div>
  )
}

export default ProjectCard
