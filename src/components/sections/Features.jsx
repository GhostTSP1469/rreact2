import { Grid2X2, MessageCircle, UsersRound } from 'lucide-react'
import meetingImg from '../../photos/Group 106.png'
import toolsImg from '../../photos/Group 122 (1).png'
import quizImg from '../../photos/Group 231.png'

export default function Features() {
  return (
    <section className="section features">
      <div className="section-title">
        <h2>
          Our <span>Features</span>
        </h2>
        <p>This very extraordinary feature can make learning activities more efficient</p>
      </div>
      <div className="feature-row">
        <img className="feature-image" src={meetingImg} alt="" />
        <div className="feature-copy">
          <h2>
            A <span>user interface</span> designed for the classroom
          </h2>
          <p><Grid2X2 size={18} /> Teachers do not get lost in the grid view.</p>
          <p><MessageCircle size={18} /> Presenters can be moved to the front.</p>
          <p><UsersRound size={18} /> Teachers can see all students at one time.</p>
        </div>
      </div>
      <div className="feature-row reverse">
        <div className="feature-copy">
          <h2>
            <span>Tools</span> For Teachers And Learners
          </h2>
          <p>
            Class has a dynamic set of teaching tools built to be deployed and
            used during class.
          </p>
        </div>
        <img className="feature-image student-feature-image" src={toolsImg} alt="" />
      </div>
      <div className="feature-row">
        <img className="feature-image" src={quizImg} alt="" />
        <div className="feature-copy">
          <h2>
            Assessments, <span>Quizzes</span>, Tests
          </h2>
          <p>Easily launch live assignments, quizzes and tests.</p>
        </div>
      </div>
    </section>
  )
}
