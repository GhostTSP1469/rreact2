import testimonialImg from '../../photos/Group 57.png'

export default function Testimonials() {
  return (
    <section className="section testimonial">
      <div className="testimonial-copy">
        <span>TESTIMONIAL</span>
        <h2>What They Say?</h2>
        <p>TOTC has got more than 100k positive ratings from users around the world.</p>
        <button className="btn btn-outline" type="button">
          Write your assessment
        </button>
      </div>
      <div className="testimonial-card">
        <img className="portrait" src={testimonialImg} alt="" />
        <blockquote>
          Thank you so much for your help. It's exactly what I've been looking for.
          You won't regret it. It really saves me time and effort.
        </blockquote>
        <strong>Gloria Rose</strong>
      </div>
    </section>
  )
}
