import { useState, useEffect } from "react";

import PostList from "./PostList";
import SearchBar from "./SearchBar";
import CategoryFilter from "./CategoryFilter";
import SortSelect from "./SortSelect";

import { getPosts, getCategories } from "../API/client";

function CommunityFeed({ categoryId = "" }) {
  const [posts, setPosts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState("");
  const [sort, setSort] = useState("newest");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [categoryError, setCategoryError] =
    useState("");
  const [retry, setRetry] = useState(0);

  const isCategoryPage = categoryId !== "";

  const activeCategory =
    isCategoryPage ? categoryId : selectedCategory;

  // Retrieve categories for the All Discussions page
  useEffect(() => {
    if (isCategoryPage) return;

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
  }, [retry, isCategoryPage]);

  // Retrieve posts whenever filters change
  useEffect(() => {
    let active = true;

    async function fetchPosts() {
      setLoading(true);
      setError("");

      try {
        const data = await getPosts({
          search,
          category_id: activeCategory,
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
  }, [search, activeCategory, sort, retry]);

  function clearFilters() {
    setSearch("");
    setSelectedCategory("");
    setSort("newest");
  }

  return (
    <div className="community-feed">

      <section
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

          {!isCategoryPage && (
            <CategoryFilter
              categories={categories}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
            />
          )}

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

          <p>Try another keyword or clear your filters.</p>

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

export default CommunityFeed;