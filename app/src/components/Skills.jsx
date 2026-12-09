const skills = [
  { name: 'HTML', level: 90, color: 'danger' },
  { name: 'CSS', level: 80, color: 'primary' },
  { name: 'JavaScript', level: 70, color: 'warning' },
  { name: 'React', level: 45, color: 'info' },
  { name: 'Git', level: 100, color: 'success' },
]

function Skills() {
  return (
    <section id="habilidades" className="py-5">
      <div className="container">
        <h2 className="text-center fw-bold mb-4">Habilidades</h2>
        <div className="row justify-content-center">
          <div className="col-12 col-md-10 col-lg-8">
            {skills.map((skill) => (
              <div className="mb-3" key={skill.name}>
                <div className="d-flex justify-content-between mb-1">
                  <span className="fw-semibold">{skill.name}</span>
                  <span className="text-body-secondary">{skill.level}%</span>
                </div>
                <div
                  className="progress"
                  role="progressbar"
                  aria-label={skill.name}
                  aria-valuenow={skill.level}
                  aria-valuemin="0"
                  aria-valuemax="100"
                >
                  <div
                    className={`progress-bar bg-${skill.color}`}
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills
