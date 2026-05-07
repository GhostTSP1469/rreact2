import instructorImg from '../../photos/Group 22.png'
import studentsImg from '../../photos/Group 23 (1).png'
import classImg from '../../photos/Group 40 (1).png'

export default function About() {
  return (
    <section className="section about-section">
      <div className="section-title">
        <h2>
          What is <span>TOTC?</span>
        </h2>
        <p>
          TOTC is a platform that allows educators to create online classes whereby they can
          store the course materials online; manage assignments, quizzes and exams; monitor
          due dates; grade results and provide students with feedback all in one place.
        </p>
      </div>
      <div className="role-grid">
        <article
          className="role-card instructor"
          style={{ backgroundImage: `linear-gradient(rgba(37, 38, 65, 0.42), rgba(37, 38, 65, 0.42)), url("${instructorImg}")` }}
        >
          <h3>FOR INSTRUCTORS</h3>
          <button className="btn btn-outline-light" type="button">
            Start a class today
          </button>
        </article>
        <article
          className="role-card students"
          style={{ backgroundImage: `linear-gradient(rgba(37, 38, 65, 0.35), rgba(37, 38, 65, 0.35)), url("${studentsImg}")` }}
        >
          <h3>FOR STUDENTS</h3>
          <button className="btn btn-primary" type="button">
            Enter access code
          </button>
        </article>
      </div>
      <div className="split-row">
        <div>
          <h2>
            Everything you can do in a physical classroom, <span>you can do with TOTC</span>
          </h2>
          <p>
            TOTC's school management software helps traditional and online schools manage
            scheduling, attendance, payments and virtual classrooms all in one secure cloud-based system.
          </p>
          <a href="#learn">Learn more</a>
        </div>
        <div className="video-card" style={{ backgroundImage: `url("${classImg}")` }}>
          <button className="play-btn" type="button" aria-label="Play video">
            ▶
          </button>
        </div>
      </div>
    </section>
  )
}
