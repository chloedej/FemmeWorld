function SearchBar({ search, onSearchChange }) {
  return (
    <div className="feed-search">
      <label htmlFor="post-search">
        Search Discussions
      </label>

      <input
        id="post-search"
        type="search"
        placeholder="Search community posts..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
      />
    </div>
  );
}

export default SearchBar;