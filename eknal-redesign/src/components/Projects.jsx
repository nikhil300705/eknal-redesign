import tuts from "../assets/tuts.png"
import solutions from "../assets/solutions.png"

function Projects() {
  return (
    <section className="projects-section">

      <h2 className="section-title">
        Our Projects
      </h2>

      <div className="projects-grid">

        <div className="project-card">
          <img src={tuts} alt="Eknal Tuts" />

          <h3>Eknal Tuts - Tech Learning Platform</h3>

          <p>
            Learn the latest technologies with hands-on real-time
            experience from industry experts.
          </p>

          <div className="meta">
            <p>Status: In Development</p>
            <p>Category: Education & Training</p>
          </div>

        </div>

        <div className="project-card">
          <img src={solutions} alt="Eknal MS" />

          <h3>Eknal MS - Business Management Solutions</h3>

          <p>
            Customized management systems for clinics,
            restaurants and businesses.
          </p>

          <div className="meta">
            <p>Status: In Development</p>
            <p>Category: Business & Management</p>
          </div>

        </div>

      </div>

    </section>
  )
}

export default Projects