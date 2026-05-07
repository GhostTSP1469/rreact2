import { Clock, Grid2X2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import courseImg1 from '../../photos/Rectangle 188.png'
import courseImg2 from '../../photos/Group 40.png'
import courseImg3 from '../../photos/Group 40 (1).png'
import courseImg4 from '../../photos/Rectangle 189.png'

const images = [courseImg1, courseImg2, courseImg3, courseImg4]

export default function CourseCard({ title, index = 0 }) {
  return (
    <article className="course-card">
      <Link to="/courses/aws-certified">
        <img className="course-photo" src={images[index % images.length]} alt="" />
      </Link>
      <div className="course-meta">
        <span><Grid2X2 size={16} /> Design</span>
        <span><Clock size={18} /> 3 Month</span>
      </div>
      <Link to="/courses/aws-certified">
        <h3>{title}</h3>
      </Link>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor</p>
      <div className="course-bottom">
        <span className="teacher"><span className="avatar-mini" /> Lina</span>
        <span><del>$100</del> <strong>$80</strong></span>
      </div>
    </article>
  )
}
