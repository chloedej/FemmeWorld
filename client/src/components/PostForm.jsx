import { useState, useEffect } from 'react';

const EMPTY = {
  title: '',
  body: '',
  author_name: '',
  is_anonymous: false,
  category_id: '',
};

function PostForm({ initialValues, categories, onSubmit, submitLabel = 'Save' }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  // Prefill when editing: initialValues arrive from the server after a fetch.
  useEffect(() => {
    if (initialValues) {
      setValues({
        title: initialValues.title ?? '',
        body: initialValues.body ?? '',
        author_name: initialValues.author_name ?? '',
        is_anonymous: initialValues.is_anonymous ?? false,
        category_id: initialValues.category_id ?? '',
      });
    }
  }, [initialValues]);

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    setValues((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setErrors({});
    try {
      await onSubmit({
        ...values,
        category_id: Number(values.category_id),
      });
    } catch (err) {
      setErrors(err.fieldErrors ?? { form: err.message });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="form">
      <div className="form-field">
        <label htmlFor="title">Title</label>
        <input
          id="title"
          name="title"
          type="text"
          value={values.title}
          onChange={handleChange}
          maxLength={150}
        />
        {errors.title && <p className="field-error">{errors.title}</p>}
      </div>

      <div className="form-field">
        <label htmlFor="body">Body</label>
        <textarea
          id="body"
          name="body"
          rows={6}
          value={values.body}
          onChange={handleChange}
        />
        {errors.body && <p className="field-error">{errors.body}</p>}
      </div>

      <div className="form-field">
        <label htmlFor="category_id">Category</label>
        <select
          id="category_id"
          name="category_id"
          value={values.category_id}
          onChange={handleChange}
        >
          <option value="">Choose a category</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
        {errors.category_id && <p className="field-error">{errors.category_id}</p>}
      </div>

      <div className="form-field">
        <label className="checkbox-label">
          <input
            name="is_anonymous"
            type="checkbox"
            checked={values.is_anonymous}
            onChange={handleChange}
          />
          Post anonymously
        </label>
      </div>

      {!values.is_anonymous && (
        <div className="form-field">
          <label htmlFor="author_name">Display name</label>
          <input
            id="author_name"
            name="author_name"
            type="text"
            value={values.author_name}
            onChange={handleChange}
            maxLength={100}
          />
          {errors.author_name && <p className="field-error">{errors.author_name}</p>}
        </div>
      )}

      {errors.form && <p className="form-error">{errors.form}</p>}

      <button type="submit" disabled={submitting}>
        {submitting ? 'Saving…' : submitLabel}
      </button>
    </form>
  );
}

export default PostForm;
