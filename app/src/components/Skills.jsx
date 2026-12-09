const skills = ['HTML', 'CSS', 'JavaScript', 'React', 'Git']

function Skills() {
  return (
    <section id="habilidades" className="py-5">
      <div className="container">
        <h2 className="text-center fw-bold mb-4">Habilidades</h2>
        <div className="row justify-content-center">
          <div className="col-12 col-md-6 col-lg-4">
            <ul className="list-group">
              {skills.map((skill) => (
                <li className="list-group-item" key={skill}>
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills
