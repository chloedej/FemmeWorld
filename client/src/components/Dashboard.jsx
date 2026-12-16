import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

import { communities } from "../categories";
import { getPosts, getCategories } from "../API/client";

function Dashboard() {
  const navigate = useNavigate();

  const [posts, setPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] =
    useState("");

  const [draft, setDraft] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let active = true;

    async function loadDashboard() {
      setLoading(true);
      setError("");

      try {
        const [postData, categoryData] =
          await Promise.all([
            getPosts(),
            getCategories(),
          ]);

        if (active) {
          setPosts(postData);
          setCategories(categoryData);
        }
      } catch (err) {
        if (active) {
          setError(err.message);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadDashboard();

    return () => {
      active = false;
    };
  }, [retry]);

  // Calculate the total number of comments
  const totalComments = posts.reduce(
    (total, post) =>
      total + Number(post.comment_count || 0),
    0
  );

  // Calculate the number of posts in each community
  function getPostCount(name) {
    return posts.filter(
      (post) => post.category_name === name
    ).length;
  }

  // Open the existing New Post page
  function handleCreatePost(event) {
    event.preventDefault();

    navigate("/new-post", {
      state: {
        categoryId: selectedCategory,
        draft: draft,
      },
    });
  }

  return (
    <div className="container dashboard">

      {/* DASHBOARD HEADER */}
      <header className="page-header dashboard-header">
        <span className="controls-eyebrow">
          ✧ YOUR COMMUNITY SPACE
        </span>

        <h1>Welcome to your world.</h1>

        <p>
          A little conversation can change everything.
        </p>
      </header>

      {/* QUICK CREATE POST */}
      <section className="dashboard-composer">

        <div className="composer-heading">
          <div
            className="composer-avatar"
            aria-hidden="true"
          >
            ♡
          </div>

          <div>
            <h2>What's on your mind?</h2>
            <p>Your voice belongs here.</p>
          </div>

          <span
            className="composer-sparkle"
            aria-hidden="true"
          >
            ✧
          </span>
        </div>

        <form onSubmit={handleCreatePost}>

          <textarea
            className="composer-input"
            aria-label="Start a discussion"
            placeholder="Share an experience, ask a question, or start a conversation..."
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
          />

          <div className="composer-actions">

            <select
              aria-label="Choose a community"
              value={selectedCategory}
              onChange={(e) =>
                setSelectedCategory(e.target.value)
              }
            >
              <option value="">
                Choose a community
              </option>

              {categories.map((category) => (
                <option
                  key={category.id}
                  value={category.id}
                >
                  {category.name}
                </option>
              ))}
            </select>

            <button
              type="submit"
              className="composer-submit"
            >
              Create Post →
            </button>

          </div>
        </form>
      </section>

      {error && (
        <div className="error-message" role="alert">
          <p>{error}</p>

          <button
            type="button"
            onClick={() =>
              setRetry((value) => value + 1)
            }
          >
            Try Again
          </button>
        </div>
      )}

      {/* COMMUNITY STATISTICS */}
      <section
        className="dashboard-stats"
        aria-label="Community activity"
      >

        <div className="dashboard-stat">
          <span className="stat-label">
            Communities
          </span>

          <strong>
            {loading || error ? "—" : categories.length}
          </strong>

          <span>Find your people</span>
        </div>

        <div className="dashboard-stat">
          <span className="stat-label">
            Discussions
          </span>

          <strong>
            {loading || error ? "—" : posts.length}
          </strong>

          <span>Stories being shared</span>
        </div>

        <div className="dashboard-stat">
          <span className="stat-label">
            Comments
          </span>

          <strong>
            {loading || error ? "—" : totalComments}
          </strong>

          <span>Connections being made</span>
        </div>

      </section>

      {/* COMMUNITY SECTION HEADER */}
      <div className="dashboard-section-header">
        <div>
          <span className="controls-eyebrow">
            FIND YOUR PEOPLE
          </span>

          <h2>Explore communities</h2>

          <p>
            Find the conversations that speak to you.
          </p>
        </div>

        <Link to="/community" className="view-all-link">
          View all discussions →
        </Link>
      </div>

      {/* CATEGORY CARDS */}
      <section
        className="dashboard-grid"
        aria-label="Community categories"
      >
        {communities.map((community) => (
          <Link
            key={community.slug}
            to={`/categories/${community.slug}`}
            className={`dashboard-card community-${community.slug}`}
          >

            <div className="dashboard-card-top">
              <span
                className="dashboard-card-icon"
                aria-hidden="true"
              >
                {community.icon}
              </span>

              <span
                className="community-arrow"
                aria-hidden="true"
              >
                ↗
              </span>
            </div>

            <h2>{community.name}</h2>

            <p>{community.description}</p>

            <div className="dashboard-card-bottom">

              <span className="community-post-count">
                {loading || error
                  ? "—"
                  : getPostCount(community.name)}
                {" "}discussions
              </span>

              <span className="dashboard-card-link">
                Explore →
              </span>

            </div>

          </Link>
        ))}
      </section>

    </div>
  );
}

export default Dashboard;