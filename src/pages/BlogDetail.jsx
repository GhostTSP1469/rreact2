import Footer from '../components/layout/Footer.jsx'
import Header from '../components/layout/Header.jsx'
import blogHeroImg from '../photos/Group 40.png'

export default function BlogDetail() {
  return (
    <>
      <Header theme="dark" />
      <main className="page">
        <section className="detail-hero">
          <div className="page-container">
            <p>By Themadbrains in <span>inspiration</span></p>
            <h1>Why Swift UI Should Be on the Radar of Every Mobile Developer</h1>
            <img className="blog-detail-img" src={blogHeroImg} alt="" />
          </div>
        </section>
        <article className="page-container article-page">
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent vitae velit at quam cursus laoreet.</p>
          <p>Morbi sed arcu id ante tincidunt ullamcorper. Integer convallis lacus orci, tristique tincidunt magna fringilla at.</p>
          <h2>Learning article title</h2>
          <p>Donec gravida, nisi at convallis porta, nibh lorem hendrerit dolor, sit amet facilisis magna orci vitae urna.</p>
        </article>
      </main>
      <Footer />
    </>
  )
}
