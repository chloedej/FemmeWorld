function SortSelect({ sort, onSortChange }) {
  return (
    <div className="feed-filter">
      <label htmlFor="post-sort">
        Sort By
      </label>

      <select
        id="post-sort"
        value={sort}
        onChange={(e) => onSortChange(e.target.value)}
      >
        <option value="newest">Newest</option>
        <option value="oldest">Oldest</option>
        <option value="most_commented">
          Most Commented
        </option>
      </select>
    </div>
  );
}

export default SortSelect;