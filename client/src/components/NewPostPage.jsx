import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import PostForm from '../components/PostForm';
import { getCategories, createPost } from '../api/client';
import ErrorMessage from '../components/ErrorMessage';

function NewPostPage() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [loadError, setLoadError] = useState(null);

  useEffect(() => {
    getCategories()
      .then(setCategories)
      .catch((err) => setLoadError(err.message));
  }, []);

  async function handleSubmit(values) {
    try {
      const created = await createPost(values);
      navigate(`/posts/${created.id}`);
    } catch (err) {
      err.fieldErrors = err.errors;   // pass the server's per-field map through
      throw err;
    }
  }

  if (loadError) return <ErrorMessage message={loadError} />;

  return (
    <div className="container">
      <h1>New Post</h1>
      <PostForm categories={categories} onSubmit={handleSubmit} submitLabel="Create post" />
    </div>
  );
}

export default NewPostPage;