import { Link } from "react-router-dom";
import { LINKEDIN_URL } from "../data/site";

const Footer = () => (
  <footer className="site-footer">
    <div className="wrap site-footer__inner">
      <div>
        <div className="site-footer__name">David Ansa</div>
        <p style={{ margin: 0 }}>
          Identity &amp; access management architect, London.
          <br />
          Consulting and contract work. Also open to permanent Head of IAM roles.
        </p>
      </div>

      <nav aria-label="Footer">
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/clients">Clients</Link></li>
          <li><Link to="/services">Services</Link></li>
          <li><Link to="/business">Working together</Link></li>
          <li><Link to="/pricing">Pricing guide</Link></li>
          <li><Link to="/engage">Book a call</Link></li>
          <li><Link to="/contact">Contact</Link></li>
          <li>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
              LinkedIn<span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </li>
        </ul>
      </nav>

      <p className="site-footer__legal">
        © {new Date().getFullYear()} David Ansa. All rights reserved.
      </p>
    </div>
  </footer>
);

export default Footer;
