import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="container community-feed">

      {/* HERO SECTION */}
      <header className="page-header futuristic-hero">

        <div className="hero-copy">
          <span className="hero-eyebrow">
            ✧ YOUR SPACE. YOUR VOICE. YOUR WORLD. ✧
          </span>

          <h1>
            Welcome to
            <span className="hero-brand"> FemmeWorld</span>
          </h1>

          <p className="script-text feed-tagline">
            Her world. Her voice. Her story.
          </p>

          <p className="hero-description">
            A space for women to share, connect,
            inspire, and support one another.
          </p>

          <Link to="/dashboard" className="hero-scroll">
            Explore the community <span>→</span>
          </Link>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="hero-orbit orbit-one"></div>
          <div className="hero-orbit orbit-two"></div>

          <div className="hero-orb">
            <span>✧</span>
          </div>

          <span className="hero-star star-one">✦</span>
          <span className="hero-star star-two">✧</span>
          <span className="hero-star star-three">✦</span>
        </div>

      </header>
    </div>
  );
}

export default Home;