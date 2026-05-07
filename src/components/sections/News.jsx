import newsImg1 from '../../photos/Group 40.png'
import newsImg2 from '../../photos/Rectangle 188.png'
import newsImg3 from '../../photos/Rectangle 189.png'
import newsImg4 from '../../photos/Group 40 (2).png'

const news = [
  'Class adds $30 million to its balance sheet for a Zoom-friendly edtech solution',
  'Class Technologies Inc. closes funding to meet high demand',
  'Zoom early investors are betting on a better Zoom for schools',
  'Former Blackboard CEO raises funds to bring LMS features to Zoom',
]

const newsImages = [newsImg1, newsImg2, newsImg3, newsImg4]

export default function News() {
  return (
    <section className="section news">
      <div className="section-title">
        <h2>Latest News and Resources</h2>
        <p>See the developments that have occurred to TOTC in the world</p>
      </div>
      <div className="news-grid">
        {news.map((item, index) => (
          <article className={index === 0 ? 'news-main' : 'news-item'} key={item}>
            <img className="news-image" src={newsImages[index]} alt="" />
            <span>NEWS</span>
            <h3>{item}</h3>
            <p>Class Technologies Inc., the company that created Class...</p>
          </article>
        ))}
      </div>
    </section>
  )
}
