import { Link } from 'react-router'
import './Footer.css'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <span className="footer-logo">Positivus</span>
        <nav className="footer-nav" aria-label="Footer navigation">
          <Link to="/#usecase">Use Cases</Link>
          <Link to="/#contactus">Contact Us</Link>
        </nav>
      </div>
      <div className="footer-contact">
        <h2>Contact us</h2>
        <p><strong>Email:</strong>  info@positivus.com</p>
        <address><strong>Address:</strong> Address: 1234 Main St
Moonstone City, Stardust State 12345</address>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Positivus. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer