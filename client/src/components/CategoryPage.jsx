import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";

import { communities } from "../categories";
import { getCategories } from "../API/client";
import CommunityFeed from "./CommunityFeed";

function CategoryPage() {
  const { slug } = useParams();

  const community = communities.find(
    (item) => item.slug === slug
  );

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let active = true;

    async function fetchCategories() {
      setLoading(true);
      setError("");

      try {
        const data = await getCategories();

        if (active) {
          setCategories(data);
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

    fetchCategories();

    return () => {
      active = false;
    };
  }, [retry]);

  const category = categories.find(
    (item) =>
      item.name.toLowerCase() ===
      community?.name.toLowerCase()
  );

  if (!community) {
    return (
      <div className="container empty-state">
        <h2>Community not found</h2>
        <Link to="/dashboard">
          Return to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="container category-page">

      <Link
        to="/dashboard"
        className="back-link"
      >
        ← Back to Communities
      </Link>

      <header className="page-header category-header">

        <span
          className="category-page-icon"
          aria-hidden="true"
        >
          {community.icon}
        </span>

        <h1>{community.name}</h1>

        <p>{community.description}</p>

      </header>

      <nav
        className="category-navigation"
        aria-label="Explore other communities"
      >
        {communities.map((item) => (
          <Link
            key={item.slug}
            to={`/categories/${item.slug}`}
            className={
              item.slug === slug
                ? "category-pill active-category"
                : "category-pill"
            }
            aria-current={
              item.slug === slug ? "page" : undefined
            }
          >
            {item.name}
          </Link>
        ))}
      </nav>

      {loading ? (
        <div className="loading-container" role="status">
          <div className="spinner"></div>
          <p>Loading community...</p>
        </div>
      ) : error ? (
        <div className="error-message" role="alert">
          <p>{error}</p>

          <button
            className="secondary-button"
            onClick={() => setRetry((value) => value + 1)}
          >
            Try Again
          </button>
        </div>
      ) : !category ? (
        <div className="empty-state">
          <h3>This community is unavailable</h3>

          <Link to="/dashboard">
            Explore other communities
          </Link>
        </div>
      ) : (
        <CommunityFeed
          key={category.id}
          categoryId={category.id}
        />
      )}

    </div>
  );
}

export default CategoryPage;