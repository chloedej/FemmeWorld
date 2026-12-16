
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function PostDetails() {
  const { id } = useParams();

  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [authorName, setAuthorName] = useState("");
  const [commentContent, setCommentContent] = useState("");
  const [commentError, setCommentError] = useState("");
  const [submittingComment, setSubmittingComment] = useState(false);
  const [commentsLoading, setCommentsLoading] = useState(true);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch post and comments
  useEffect(() => {
    async function fetchPost() {
      try {
        setLoading(true);
        setCommentsLoading(true);
        setError("");

        const response = await fetch(
          `http://localhost:5000/api/posts/${id}`
        );

        if (!response.ok) {
          throw new Error("Unable to load this post.");
        }

        const data = await response.json();
        setPost(data);

        const commentsResponse = await fetch(
          `http://localhost:5000/api/posts/${id}/comments`
        );

        if (!commentsResponse.ok) {
          throw new Error("Unable to load comments.");
        }

        const commentsData = await commentsResponse.json();
        setComments(commentsData);
      } catch (err) {
        setError(err.message);
      } finally {
        setCommentsLoading(false);
        setLoading(false);
      }
    }

    fetchPost();
  }, [id]);

  // Submit a comment
  async function handleCommentSubmit(event) {
    event.preventDefault();
    setCommentError("");

    if (!authorName.trim() || !commentContent.trim()) {
      setCommentError("Please enter your name and a comment.");
      return;
    }

    try {
      setSubmittingComment(true);

      const response = await fetch(
        `http://localhost:5000/api/posts/${id}/comments`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            author_name: authorName.trim(),
            content: commentContent.trim(),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to submit comment.");
      }

      setComments((previousComments) => [...previousComments, data]);
      setAuthorName("");
      setCommentContent("");
    } catch (err) {
      setCommentError(err.message);
    } finally {
      setSubmittingComment(false);
    }
  }

  // Delete a comment
  async function handleDeleteComment(commentId) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this comment?"
    );

    if (!confirmed) return;

    try {
      const response = await fetch(
        `http://localhost:5000/api/comments/${commentId}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error("Unable to delete comment.");
      }

      setComments((previousComments) =>
        previousComments.filter((comment) => comment.id !== commentId)
      );
    } catch (err) {
      setCommentError(err.message);
    }
  }

  if (loading) {
    return <p>Loading post...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (!post) {
    return <p>Post not found.</p>;
  }

  return (
    <div className="container">
      <h1>{post.title}</h1>
      <p>By {post.author_name}</p>
      <p>Category: {post.category_name}</p>
      <p>{post.content}</p>
      <p>Comments: {comments.length}</p>

      <h2>Leave a Comment</h2>

      <form onSubmit={handleCommentSubmit}>
        <div>
          <label htmlFor="authorName">Your Name</label>
          <input
            id="authorName"
            type="text"
            value={authorName}
            onChange={(event) => setAuthorName(event.target.value)}
            placeholder="Enter your name"
            maxLength={100}
            required
          />
        </div>

        <div>
          <label htmlFor="commentContent">Your Comment</label>
          <textarea
            id="commentContent"
            value={commentContent}
            onChange={(event) => setCommentContent(event.target.value)}
            placeholder="Write your comment..."
            required
          />
        </div>

        {commentError && <p>{commentError}</p>}

        <button type="submit" disabled={submittingComment}>
          {submittingComment ? "Posting..." : "Post Comment"}
        </button>
      </form>

      <h2>Comments</h2>

      {commentsLoading ? (
        <p>Loading comments...</p>
      ) : comments.length === 0 ? (
        <p>Be the first to reply!</p>
      ) : (
        <div>
          {comments.map((comment) => (
            <div key={comment.id}>
              <h3>{comment.author_name}</h3>
              <p>{comment.content}</p>

              <small>
                {new Date(comment.created_at).toLocaleString()}
              </small>

              <button
                type="button"
                onClick={() => handleDeleteComment(comment.id)}
              >
                Delete Comment
              </button>
            </div>
          ))}
        </div>
      )}

      <Link to={`/posts/${id}/edit`}>Edit Post</Link>
      <DeleteButton postId={post.id} />
    </div>
  );
}

export default PostDetails;

