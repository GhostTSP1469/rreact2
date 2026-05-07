export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-logo">
        <span className="brand">
          <span>TOTC</span>
        </span>
        <strong>Virtual Class for Zoom</strong>
      </div>
      <p>Subscribe to get our Newsletter</p>
      <form className="subscribe">
        <input placeholder="Your Email" type="email" />
        <button className="btn btn-primary" type="button">
          Subscribe
        </button>
      </form>
      <div className="footer-links">
        <span>Careers</span>
        <span>Privacy Policy</span>
        <span>Terms & Conditions</span>
      </div>
      <small>2021 Class Technologies Inc.</small>
    </footer>
  )
}
