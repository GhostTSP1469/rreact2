import CourseCard from '../components/common/CourseCard.jsx'
import SwiperRow from '../components/common/SwiperRow.jsx'
import Footer from '../components/layout/Footer.jsx'
import Header from '../components/layout/Header.jsx'
import courseImg from '../photos/Group 40.png'

const courses = [
  'AWS Certified Solutions Architect',
  'React Frontend Basics',
  'JavaScript for Beginners',
  'UI/UX Design System',
  'Business Marketing',
  'Photography Starter',
]

export default function CourseDetail() {
  return (
    <>
      <Header theme="dark" />
      <main className="page">
        <section className="detail-hero">
          <div className="page-container detail-grid">
            <div>
              <span className="pill">Design</span>
              <h1>AWS Certified Solutions Architect</h1>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.</p>
              <span className="teacher"><span className="avatar-mini" /> Lina</span>
            </div>
            <aside className="buy-card">
              <img className="course-photo detail-buy-img" src={courseImg} alt="" />
              <h2>$80 <del>$100</del></h2>
              <button className="btn btn-primary" type="button">Buy Now</button>
              <a className="btn btn-outline" href="/checkout">Go checkout</a>
            </aside>
          </div>
        </section>
        <section className="page-container page-block article-layout">
          <article>
            <h2>About Course</h2>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer convallis lacus orci, tristique tincidunt magna fringilla at.</p>
            <h2>What you will learn</h2>
            <p>Course lessons, live tasks, quizzes, discussion and simple learning progress.</p>
          </article>
          <aside className="lesson-list">
            {['Introduction', 'Design basics', 'Development', 'Final project'].map((item) => (
              <div key={item}>{item}<span>25 min</span></div>
            ))}
          </aside>
        </section>
        <section className="page-band">
          <div className="page-container">
            <div className="page-section-head">
              <h2>Related courses</h2>
              <a href="#see">See all</a>
            </div>
            <SwiperRow id="course-detail" items={courses} renderItem={(title, index) => <CourseCard title={title} index={index} />} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
