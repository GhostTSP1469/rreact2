import { Eye } from 'lucide-react'
import { Link } from 'react-router-dom'
import CourseCard from '../components/common/CourseCard.jsx'
import SwiperRow from '../components/common/SwiperRow.jsx'
import Footer from '../components/layout/Footer.jsx'
import Header from '../components/layout/Header.jsx'
import blogHeroImg from '../photos/Group 40.png'
import readImg1 from '../photos/Group 40 (2).png'
import readImg2 from '../photos/Rectangle 188.png'
import readImg3 from '../photos/Group 40 (1).png'
import readImg4 from '../photos/Rectangle 189.png'

const blogs = [
  'Why Swift UI Should Be on the Radar of Every Mobile Developer',
  'Class adds $30 million to its balance sheet for a Zoom-friendly edtech solution',
  'Zoom early investors are betting on school tools',
  'React tips for simple interfaces',
]

const courses = [
  'AWS Certified Solutions Architect',
  'React Frontend Basics',
  'JavaScript for Beginners',
  'UI/UX Design System',
  'Business Marketing',
  'Photography Starter',
]

const blogImages = [readImg1, readImg2, readImg3, readImg4]

export default function Blog() {
  return (
    <>
      <Header theme="dark" />
      <main className="page">
        <section className="blog-hero">
          <div>
            <p>By Themadbrains in <span>inspiration</span></p>
            <h1>Why Swift UI Should Be on the Radar of Every Mobile Developer</h1>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.</p>
            <Link className="btn btn-primary" to="/blog/swift-ui">Start learning now</Link>
          </div>
          <img className="blog-hero-img" src={blogHeroImg} alt="" />
        </section>

        <section className="page-container page-block">
          <h2>Reading blog list</h2>
          <div className="reading-grid">
            {['UX/UI', 'React', 'PHP', 'JavaScript'].map((item, index) => (
              <Link
                className="reading-card"
                key={item}
                style={{ backgroundImage: `linear-gradient(rgba(0,0,0,.18), rgba(0,0,0,.18)), url("${blogImages[index]}")` }}
                to="/blog/swift-ui"
              >
                <span>{item}</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="page-band">
          <div className="page-container">
            <div className="page-section-head">
              <h2>Related Blog</h2>
              <a href="#see">See all</a>
            </div>
            <SwiperRow
              id="related-blog"
              items={blogs}
              slides={2}
              renderItem={(title, index) => (
                <article className="blog-card">
                  <Link to="/blog/swift-ui">
                    <img className="blog-card-img" src={blogImages[index % blogImages.length]} alt="" />
                  </Link>
                  <h3>{title}</h3>
                  <span className="teacher"><span className="avatar-mini" /> Lina</span>
                  <p>Class launched less than a year ago by Blackboard co-founder Michael Chasen...</p>
                  <div className="blog-card-bottom">
                    <Link to="/blog/swift-ui">Read more</Link>
                    <span><Eye size={18} /> 251,232</span>
                  </div>
                </article>
              )}
            />
          </div>
        </section>

        <section className="page-container page-block">
          <div className="page-section-head">
            <h2>Marketing Articles</h2>
            <a href="#see">See all</a>
          </div>
          <SwiperRow id="marketing" items={courses} renderItem={(title, index) => <CourseCard title={title} index={index} />} />
        </section>
      </main>
      <Footer />
    </>
  )
}
