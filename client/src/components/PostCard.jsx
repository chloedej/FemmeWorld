import { Link } from "react-router-dom";

function PostCard({ post }) {
  const {
    id,
    title,
    content,
    author_name,
    category_name,
    created_at,
    comment_count,
    is_anonymous,
  } = post;

  const body = content ?? "";

  const preview =
    body.length > 150
      ? `${body.slice(0, 150)}...`
      : body;

  const author =
    is_anonymous || !author_name?.trim()
      ? "Anonymous"
      : author_name;

  const formattedDate = new Date(
    created_at
  ).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const categoryStyles = {
    Dating: "category-dating",
    Careers: "category-career",
    Finances: "category-money",
    Health: "category-lifestyle",
    Friendship: "category-lifestyle",
    "Personal Growth": "category-lifestyle",
  };

  return (
    <article className="post-card">
      <div className="post-card-header">
        <span
          className={`category-pill ${
            categoryStyles[category_name] || ""
          }`}
        >
          {category_name}
        </span>

        <time dateTime={created_at}>
          {formattedDate}
        </time>
      </div>

      <h2 className="post-card-title">
        <Link to={`/posts/${id}`}>
          {title}
        </Link>
      </h2>

      <p className="post-card-preview">
        {preview}
      </p>

      <div className="post-card-footer">
        <span>By {author}</span>

        <span>
          {comment_count}{" "}
          {comment_count === 1
            ? "comment"
            : "comments"}
        </span>
      </div>

      <Link
        className="post-card-link"
        to={`/posts/${id}`}
      >
        Read discussion →
      </Link>
    </article>
  );
}

export default PostCard;