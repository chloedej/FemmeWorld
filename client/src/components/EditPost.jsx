import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import PostForm from "./PostForm";
import { getPost, getCategories, updatePost } from "../api/client";
import LoadingSpinner from "./LoadingSpinner";
import ErrorMessage from "./ErrorMessage";

function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const [postData, categoryData] = await Promise.all([
          getPost(id),
          getCategories(),
        ]);
        if (!cancelled) {
          setPost(postData);
          setCategories(categoryData);
        }
      } catch (err) {
        if (!cancelled) setLoadError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [id]);

  async function handleSubmit(values) {
    await updatePost(id, values);
    navigate(`/posts/${id}`);
  }

  if (loading) return <LoadingSpinner />;
  if (loadError) {
    return (
      <div className="container">
        <ErrorMessage message={loadError} />
      </div>
    );
  }
  if (!post) {
    return (
      <div className="container">
        <ErrorMessage message="Post not found" />
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Edit Post</h1>
      <PostForm
        initialValues={post}
        categories={categories}
        onSubmit={handleSubmit}
        submitLabel="Save changes"
      />
    </div>
  );
}

export default EditPost;
