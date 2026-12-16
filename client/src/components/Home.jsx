
import { useState, useEffect } from "react";

import PostList from "./PostList";
import SearchBar from "./SearchBar";
import CategoryFilter from "./CategoryFilter";
import SortSelect from "./SortSelect";

import {
  getPosts,
  getCategories,
} from "../API/client";

function Home() {
  // Community data
  const [posts, setPosts] = useState([]);
  const [categories, setCategories] = useState([]);

  // Filter states
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [sort, setSort] = useState("newest");

  // Request states
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [categoryError, setCategoryError] = useState("");
  const [retry, setRetry] = useState(0);

  // Retrieve categories
  useEffect(() => {
    let active = true;

    async function fetchCategories() {
      try {
        setCategoryError("");
        const data = await getCategories();

        if (active) {
          setCategories(data);
        }
      } catch (err) {
        if (active) {
          setCategoryError(err.message);
        }
      }
    }

    fetchCategories();

    return () => {
      active = false;
    };
  }, [retry]);

  // Retrieve posts whenever filters change
  useEffect(() => {
    let active = true;

    async function fetchPosts() {
      setLoading(true);
      setError("");

      try {
        const data = await getPosts({
          search,
          category_id: selectedCategory,
          sort,
        });

        if (active) {
          setPosts(data);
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

    fetchPosts();

    return () => {
      active = false;
    };
  }, [search, selectedCategory, sort, retry]);

  // Reset all filters
  function clearFilters() {
    setSearch("");
    setSelectedCategory("");
    setSort("newest");
  }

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

          <a href="#community-feed" className="hero-scroll">
            Explore the community <span>↓</span>
          </a>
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

      {/* SEARCH AND FILTERS */}
      <section
        id="community-feed"
        className="feed-controls"
        aria-label="Filter community posts"
      >
        <div className="feed-controls-heading">
          <span className="controls-eyebrow">
            DISCOVER YOUR COMMUNITY
          </span>
          <h2>Find your conversation</h2>
        </div>

        <SearchBar
          search={search}
          onSearchChange={setSearch}
        />

        <div className="feed-filter-row">
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />

          <SortSelect
            sort={sort}
            onSortChange={setSort}
          />
        </div>

        <button
          type="button"
          className="clear-filters"
          onClick={clearFilters}
        >
          Clear Filters
        </button>
      </section>

      {/* CATEGORY ERROR */}
      {categoryError && (
        <div className="error-message" role="alert">
          <p>{categoryError}</p>

          <button
            className="secondary-button"
            onClick={() => setRetry((value) => value + 1)}
          >
            Retry
          </button>
        </div>
      )}

      {/* COMMUNITY POSTS */}
      {loading ? (
        <div className="loading-container" role="status">
          <div className="spinner"></div>
          <p>Loading community posts...</p>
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
      ) : posts.length === 0 ? (
        <div className="empty-state">
          <h3>No posts match your search</h3>

          <p>
            Try another keyword or select a different category.
          </p>

          <button
            className="primary-button"
            onClick={clearFilters}
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <>
          <p className="feed-results" aria-live="polite">
            {posts.length}{" "}
            {posts.length === 1 ? "post" : "posts"} found
          </p>

          <PostList posts={posts} />
        </>
      )}
    </div>
  );
}

export default Home;
