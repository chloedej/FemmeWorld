import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PostForm from "./PostForm";
import { getCategories, createPost } from "../api/client";
import ErrorMessage from "./ErrorMessage";

function NewPost() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [loadError, setLoadError] = useState(null);

  useEffect(() => {
    getCategories()
      .then(setCategories)
      .catch((err) => setLoadError(err.message));
  }, []);

  async function handleSubmit(values) {
    const created = await createPost(values);
    navigate(`/posts/${created.id}`);
  }

  if (loadError) {
    return (
      <div className="container">
        <ErrorMessage message={loadError} />
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Create a New Post</h1>
      <p>Share your thoughts and experiences with the community.</p>
      <PostForm
        categories={categories}
        onSubmit={handleSubmit}
        submitLabel="Publish post"
      />
    </div>
  );
}

export default NewPost;
