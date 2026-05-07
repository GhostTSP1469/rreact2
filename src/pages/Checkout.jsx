import Footer from '../components/layout/Footer.jsx'
import Header from '../components/layout/Header.jsx'
import courseImg from '../photos/Group 40.png'

export default function Checkout() {
  return (
    <>
      <Header theme="dark" />
      <main className="page page-container checkout-layout">
        <form className="checkout-form">
          <h1>Checkout</h1>
          <input placeholder="Card holder name" />
          <input placeholder="Card number" />
          <div>
            <input placeholder="MM/YY" />
            <input placeholder="CVC" />
          </div>
          <button className="btn btn-primary" type="button">Pay now</button>
        </form>
        <aside className="order-card">
          <img className="course-photo detail-buy-img" src={courseImg} alt="" />
          <h2>AWS Certified Solutions Architect</h2>
          <p>Total</p>
          <strong>$80</strong>
        </aside>
      </main>
      <Footer />
    </>
  )
}
