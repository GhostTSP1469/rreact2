import { Play } from 'lucide-react'
import heroGirl from '../../photos/lovely-teenage-girl-with-curly-hair-posing-yellow-tshirt-min 1.png'
import heroCards from '../../photos/Group 451.png'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-inner">
        <div className="hero-copy">
          <h1>
            <span>Studying</span> Online is now much easier
          </h1>
          <p>TOTC is an interesting platform that will teach you in a more interactive way</p>
          <div className="hero-actions">
            <button className="btn btn-soft" type="button">
              Join for free
            </button>
            <button className="play-btn" type="button" aria-label="Watch how it works">
              <Play size={22} fill="currentColor" />
            </button>
            <span>Watch how it works</span>
          </div>
        </div>
        <div className="hero-art">
          <img className="hero-cards-img" src={heroCards} alt="" />
          <img className="hero-girl-img" src={heroGirl} alt="" />
        </div>
      </div>
    </section>
  )
}
