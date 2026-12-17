import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getPosts } from "../API/client";

const featuredCommunities = [
  {
    category: "Dating",
    image: "/images/girl-talk.png",
    alt: "Women enjoying a conversation over brunch",
    theme: "dating",
    icon: "♡",
  },
  {
    category: "Careers",
    image: "/images/career-woman.png",
    alt: "Professional woman working in a modern office",
    theme: "careers",
    icon: "✦",
  },
  {
    category: "Personal Growth",
    image: "/images/growing-together.png",
    alt: "Women sharing a thoughtful conversation",
    theme: "growth",
    icon: "✧",
  },
];

function ConversationPreview() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadConversations() {
      try {
        const data = await getPosts({
          sort: "most_commented",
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

    loadConversations();

    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="home-conversations">

      <header className="editorial-section-heading">
        <span className="editorial-eyebrow">
          ✧ 02 — THE CONVERSATIONS ✧
        </span>

        <h2 className="editorial-section-title">
          Girl, <span>let's talk.</span>
        </h2>

        <p>A little glimpse into our world.</p>

        <div className="editorial-divider" />
      </header>

      {loading ? (
        <div className="loading-container" role="status">
          <div className="spinner" />
          <p>Discovering conversations...</p>
        </div>
      ) : error ? (
        <div className="empty-state">
          <p>Conversations are currently unavailable.</p>
          <Link to="/community">
            Browse discussions →
          </Link>
        </div>
      ) : (
        <div className="editorial-stories">

          {featuredCommunities.map((feature) => {
            const post = posts.find(
              (item) =>
                item.category_name === feature.category
            );

            const content =
              post?.content ?? post?.body ?? "";

            const preview =
              content.length > 140
                ? `${content.slice(0, 140)}...`
                : content;

            return (
              <article
                key={feature.category}
                className={`editorial-story story-${feature.theme}`}
              >

                <div className="editorial-story-photo">
                  <img
                    src={feature.image}
                    alt={feature.alt}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.hidden = true;
                    }}
                  />
                </div>

                <div className="editorial-story-content">

                  <div className="editorial-story-top">
                    <span>
                      {feature.icon} {feature.category}
                    </span>

                    <span aria-hidden="true">↗</span>
                  </div>

                  <h3>
                    {post?.title ||
                      `Explore ${feature.category}`}
                  </h3>

                  <p className="editorial-excerpt">
                    {post
                      ? `“${preview}”`
                      : "Start a conversation in this community."}
                  </p>

                  <div className="editorial-story-footer">
                    <span>
                      {post
                        ? `${post.comment_count} ${
                            Number(post.comment_count) === 1
                              ? "comment"
                              : "comments"
                          }`
                        : "Find your community"}
                    </span>

                    <Link
                      to={
                        post
                          ? `/posts/${post.id}`
                          : `/categories/${
                              feature.category
                                .toLowerCase()
                                .replaceAll(" ", "-")
                            }`
                      }
                    >
                      Join the discussion →
                    </Link>
                  </div>

                </div>
              </article>
            );
          })}

        </div>
      )}

      <div className="editorial-center">
        <Link
          to="/community"
          className="editorial-outline-button"
        >
          Discover more conversations →
        </Link>
      </div>

    </section>
  );
}

export default ConversationPreview;