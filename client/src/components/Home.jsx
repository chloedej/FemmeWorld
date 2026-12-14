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
  const [selectedCategory, setSelectedCategory] =
    useState("");
  const [sort, setSort] = useState("newest");

  // Request states
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [categoryError, setCategoryError] =
    useState("");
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
      <header className="page-header">
        <h1>Welcome to FemmeWorld</h1>

        <p className="script-text feed-tagline">
          Her world. Her voice. Her story.
        </p>

        <p>
          A space for women to share, connect, and
          support one another.
        </p>
      </header>

      <section
        className="feed-controls"
        aria-label="Filter community posts"
      >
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
            Try another keyword or select a
            different category.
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