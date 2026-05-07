import CourseCard from '../components/common/CourseCard.jsx'
import SwiperRow from '../components/common/SwiperRow.jsx'
import Footer from '../components/layout/Footer.jsx'
import Header from '../components/layout/Header.jsx'
import ExploreCourses from '../components/sections/ExploreCourses.jsx'
import courseImg1 from '../photos/Group 40.png'
import courseImg2 from '../photos/Group 40 (1).png'
import courseImg3 from '../photos/Group 40 (2).png'

const courses = [
  'AWS Certified Solutions Architect',
  'React Frontend Basics',
  'JavaScript for Beginners',
  'UI/UX Design System',
  'Business Marketing',
  'Photography Starter',
]

const courseImages = [courseImg1, courseImg2, courseImg3]

export default function Courses() {
  return (
    <>
      <Header theme="dark" />
      <main className="page">
        <section className="courses-hero">
          <div className="page-container">
            <div className="page-section-head">
              <h1>Welcome back, ready for your next lesson?</h1>
              <a href="#history">View history</a>
            </div>
            <SwiperRow
              id="continue"
              items={courses}
              slides={3}
              renderItem={(title, index) => (
                <article className="continue-card">
                  <img className="course-photo" src={courseImages[index % courseImages.length]} alt="" />
                  <h3>{title}</h3>
                  <span className="teacher"><span className="avatar-mini" /> Lina</span>
                  <div className="progress"><span style={{ width: `${60 + index * 6}%` }} /></div>
                  <small>Lesson 5 of 7</small>
                </article>
              )}
            />
          </div>
        </section>

        <ExploreCourses />

        <section className="page-band">
          <div className="page-container">
            <div className="page-section-head">
              <h2>Recommended for you</h2>
              <a href="#see">See all</a>
            </div>
            <SwiperRow id="recommended" items={courses} renderItem={(title, index) => <CourseCard title={title} index={index} />} />
          </div>
        </section>

        <section className="page-container page-block">
          <div className="page-section-head">
            <h2>Get choice of your course</h2>
            <a href="#see">See all</a>
          </div>
          <SwiperRow id="choice" items={courses} renderItem={(title, index) => <CourseCard title={title} index={index + 1} />} />
        </section>

        <section className="cta-box">
          <h2>Online coaching lessons for remote learning.</h2>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor</p>
          <button className="btn btn-primary" type="button">Start learning now</button>
        </section>

        <section className="page-band">
          <div className="page-container">
            <div className="page-section-head">
              <h2>Student are viewing</h2>
              <a href="#see">See all</a>
            </div>
            <SwiperRow id="students" items={courses} renderItem={(title, index) => <CourseCard title={title} index={index + 2} />} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
