import PostCard from "./PostCard";

function PostList({ posts }) {
  return (
    <section
      className="post-list"
      aria-label="Community posts"
    >
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
        />
      ))}
    </section>
  );
}

export default PostList;