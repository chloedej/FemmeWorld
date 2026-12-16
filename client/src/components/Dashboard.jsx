import { Link } from "react-router-dom";
import { communities } from "../categories";

function Dashboard() {
  return (
    <div className="container dashboard">

      <header className="page-header dashboard-header">
        <span className="controls-eyebrow">
          DISCOVER YOUR COMMUNITY
        </span>

        <h1>Your world. Your conversations.</h1>

        <p>
          Explore the communities that matter to you.
        </p>
      </header>

      <section
        className="dashboard-grid"
        aria-label="Community categories"
      >
        {communities.map((community) => (
          <Link
            key={community.slug}
            to={`/categories/${community.slug}`}
            className="glass-card dashboard-card"
          >
            <span
              className="dashboard-card-icon"
              aria-hidden="true"
            >
              {community.icon}
            </span>

            <h2>{community.name}</h2>

            <p>{community.description}</p>

            <span className="dashboard-card-link">
              Explore Community →
            </span>
          </Link>
        ))}
      </section>

      <section className="dashboard-all-posts">
        <Link
          to="/community"
          className="nav-button"
        >
          Browse All Discussions
        </Link>
      </section>

    </div>
  );
}

export default Dashboard;