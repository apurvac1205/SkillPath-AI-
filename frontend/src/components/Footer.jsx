import { Link } from "react-router-dom";
import "../styles/footer.css";

function Footer() {
  return (
    <footer className="footer">

      <h2>SkillPath AI</h2>

      <div className="footer-links">

        <Link to="/">Home</Link>

        <Link to="/about">About</Link>

        <Link to="/contact">Contact</Link>

      </div>

      <p>© 2026 SkillPath AI. All Rights Reserved.</p>

    </footer>
  );
}

export default Footer;