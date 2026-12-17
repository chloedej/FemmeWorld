import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="femme-footer">

      <div className="footer-main">

        <div className="footer-brand">

          <Link to="/">
            <img
              src="/femmeworld-logo.png"
              alt="FemmeWorld"
            />
          </Link>

          <p>Her world. Her voice. Her story.</p>

          <span>
            A little more connected, together.
          </span>

        </div>

        <nav
          className="footer-navigation"
          aria-label="Footer navigation"
        >

          <h3>Explore</h3>

          <Link to="/dashboard">
            Our Communities
          </Link>

          <Link to="/community">
            All Discussions
          </Link>

          <Link to="/new-post">
            Start a Conversation
          </Link>

        </nav>

      </div>

      <div className="footer-bottom">

        <span>
          © {new Date().getFullYear()} FemmeWorld.
        </span>

        <span>Made for connection. ♡</span>

      </div>

    </footer>
  );
}

export default Footer;