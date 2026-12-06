import { Link } from "react-router-dom";
import Logo from "./Logo.jsx";
import Icon from "./Icons.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function Footer() {
  const { user } = useAuth();

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Logo variant="light" size={44} />
          <p>
            ResumeIQ checks your resume against any job description and shows what to fix, so more of your
            applications reach a human.
          </p>
          <Link to="/checker" className="btn small footer-cta">
            Check my resume <Icon name="arrow" size={16} />
          </Link>
        </div>

        <nav aria-label="Product">
          <h3>Product</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/checker">Resume Checker</Link></li>
            <li><Link to="/templates">Resume Templates</Link></li>
          </ul>
        </nav>

        <nav aria-label="Company">
          <h3>Company</h3>
          <ul>
            <li><Link to="/about">About ResumeIQ</Link></li>
            <li><Link to="/about#how-it-works">How scoring works</Link></li>
            <li><Link to="/about#faq">FAQ</Link></li>
          </ul>
        </nav>

        <nav aria-label="Account">
          <h3>Account</h3>
          <ul>
            {user ? (
              <li><Link to="/checker">My recent checks</Link></li>
            ) : (
              <>
                <li><Link to="/login">Log in</Link></li>
                <li><Link to="/login?mode=signup">Create free account</Link></li>
              </>
            )}
          </ul>
        </nav>

        <div className="footer-trust">
          <h3>Your data</h3>
          <ul>
            <li><Icon name="lock" size={16} /> Your PDF is never stored</li>
            <li><Icon name="shield" size={16} /> Passwords are hashed</li>
            <li><Icon name="bolt" size={16} /> Free to use</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom-wrap">
        <div className="container footer-bottom">
          <span>&copy; 2026 ResumeIQ. All rights reserved.</span>
          <span>Scores are estimates. Real ATS software differs from company to company.</span>
        </div>
      </div>
    </footer>
  );
}
