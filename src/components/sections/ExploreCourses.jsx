import { ArrowRight, Award, Globe2, Palette, Star } from 'lucide-react'
import courseImg1 from '../../photos/Rectangle 188.png'
import courseImg2 from '../../photos/Group 40.png'
import courseImg3 from '../../photos/Group 40 (1).png'

const tabLabels = [
  'Ut Sed Eros',
  'Curabitur Egestas',
  'Quisque Consequat',
  'Cras Convallis',
  'Vestibulum Faucibu',
  'Ut Sed Eros',
  'Vestibulum Faucibu',
]

const tabColors = ['#ff7300', '#ff796f', '#b95a16', '#ffb400', '#bb6bed', '#08a7e8', '#6bb7a7']

const rows = [
  {
    title: 'Lorem Ipsum',
    Icon: Palette,
    image: courseImg2,
    accent: '#13bfd3',
    leadTabs: 7,
    trailTabs: 0,
  },
  {
    title: 'Quisque a Consequat',
    Icon: Globe2,
    image: courseImg3,
    accent: '#ff2f78',
    leadTabs: 4,
    trailTabs: 3,
  },
  {
    title: 'Aenean Facilisis',
    Icon: Award,
    image: courseImg1,
    accent: '#13bfd3',
    leadTabs: 1,
    trailTabs: 6,
  },
]

function ExploreTab({ label, index }) {
  return (
    <div className="explore-tab" style={{ '--tab-color': tabColors[index % tabColors.length] }}>
      <span>{label}</span>
    </div>
  )
}

function TabGroup({ start = 0, count }) {
  return (
    <div className="explore-tabs">
      {Array.from({ length: count }, (_, index) => {
        const tabIndex = (start + index) % tabLabels.length

        return <ExploreTab key={`${start}-${index}`} index={tabIndex} label={tabLabels[tabIndex]} />
      })}
    </div>
  )
}

function FeaturedCourse({ accent, image }) {
  return (
    <article className="explore-feature-card" style={{ '--course-accent': accent }}>
      <img className="explore-feature-img" src={image} alt="" />
      <div className="explore-feature-copy">
        <h3>Integer id Orc Sed Ante Tincidunt</h3>
        <p>Cras convallis lacus orci, tristique tincidunt magna fringilla at faucibus vel.</p>
        <div className="explore-rating">
          <span aria-label="5 stars">
            {Array.from({ length: 5 }, (_, index) => (
              <Star key={index} size={22} fill="currentColor" />
            ))}
          </span>
          <strong>$ 450</strong>
        </div>
        <button className="explore-button" type="button">
          Explore
        </button>
      </div>
    </article>
  )
}

export default function ExploreCourses() {
  return (
    <section className="explore-course">
      <div className="page-container">
        <div className="explore-title">
          <h2>Explore Course</h2>
          <p>Ut sed eros finibus, placerat orci id, dapibus.</p>
        </div>

        <div className="explore-rows">
          {rows.map(({ title, Icon, image, accent, leadTabs, trailTabs }, rowIndex) => (
            <div className="explore-row" key={title}>
              <div className="explore-row-head">
                <h3>
                  <Icon size={24} />
                  {title}
                </h3>
                <a href="#recommended">
                  See all
                  <ArrowRight size={34} />
                </a>
              </div>
              <div className="explore-scroller">
                <div className="explore-track">
                  <TabGroup count={leadTabs} start={rowIndex} />
                  <FeaturedCourse accent={accent} image={image} />
                  {trailTabs > 0 && <TabGroup count={trailTabs} start={rowIndex + leadTabs} />}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
