import Footer from '../components/layout/Footer.jsx'
import Header from '../components/layout/Header.jsx'

const plans = ['Free', 'Individual', 'Corporate']

export default function Membership() {
  return (
    <>
      <Header theme="dark" />
      <main className="page page-container page-block">
        <div className="membership-title">
          <h1>Affordable pricing</h1>
          <p>Choose the best plan for online learning.</p>
        </div>
        <div className="pricing-grid">
          {plans.map((plan, index) => (
            <article className="price-card" key={plan}>
              <span>{plan}</span>
              <h2>{index === 0 ? 'Free' : `$${index * 49}`}</h2>
              <p>For students and learning teams.</p>
              <ul>
                <li>Course access</li>
                <li>Live classes</li>
                <li>Support</li>
              </ul>
              <button className="btn btn-primary" type="button">Get started</button>
            </article>
          ))}
        </div>
      </main>
      <Footer />
    </>
  )
}
