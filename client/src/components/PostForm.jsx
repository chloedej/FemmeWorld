import { useState, useEffect } from "react";

const DISPLAY_NAMES = ["Jordan", "Amara"];

const EMPTY = {
  title: "",
  content: "",
  author_name: DISPLAY_NAMES[0],
  is_anonymous: false,
  category_id: "",
};


function validate(values) {
  const errors = {};

  if (!values.title.trim()) {
    errors.title = "Title is required";
  } else if (values.title.trim().length > 150) {
    errors.title = "Title must be 150 characters or fewer";
  }

  if (!values.content.trim()) {
    errors.body = "Content is required";
  } else if (values.content.trim().length < 10) {
    errors.body = "Content must be at least 10 characters";
  }

  if (!values.is_anonymous && !values.author_name.trim()) {
    errors.author_name = "Display name is required unless posting anonymously";
  }

  if (!values.category_id) {
    errors.category_id = "Please choose a category";
  }

  return errors;
}

function PostForm({ initialValues, categories, onSubmit, submitLabel = "Save" }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  // Prefill when editing: initialValues arrive after the parent's fetch.
  useEffect(() => {
    if (initialValues) {
      setValues({
        title: initialValues.title ?? "",
        content: initialValues.content ?? "",
        author_name: initialValues.author_name ?? "",
        is_anonymous: initialValues.is_anonymous ?? false,
        category_id: initialValues.category_id ?? "",
      });
    }
  }, [initialValues]);

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    setValues((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const found = validate(values);
    if (Object.keys(found).length > 0) {
      setErrors(found);
      return;
    }

    setSubmitting(true);
    setErrors({});

    try {
      await onSubmit({
        title: values.title.trim(),
        content: values.content.trim(),
        author_name: values.is_anonymous ? null : values.author_name.trim(),
        is_anonymous: values.is_anonymous,
        category_id: Number(values.category_id),
      });
   } catch (err) {
  console.error("Submit failed:", err);
  setErrors({ form: err.message });
  setSubmitting(false);
}

    // On success the parent navigates away, so no setSubmitting(false) here.
  }

  return (
    <form className="form-container" onSubmit={handleSubmit}>
      <div className="form-field">
        <label htmlFor="title">Title</label>
        <input
          id="title"
          name="title"
          type="text"
          value={values.title}
          onChange={handleChange}
          maxLength={150}
          placeholder="What's on your mind?"
        />
        {errors.title && <p className="field-error">{errors.title}</p>}
      </div>

      <div className="form-field">
        <label htmlFor="content">Content</label>
        <textarea
          id="content"
          name="content"
          rows={6}
          value={values.content}
          onChange={handleChange}
          placeholder="Share your experience..."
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
    <label htmlFor="author_name">Posting as</label>
    <select
      id="author_name"
      name="author_name"
      value={values.author_name}
      onChange={handleChange}
    >
      {DISPLAY_NAMES.map((name) => (
        <option key={name} value={name}>
          {name}
        </option>
      ))}
    </select>
    {errors.author_name && <p className="field-error">{errors.author_name}</p>}
  </div>
)}

      {errors.form && <p className="form-error">{errors.form}</p>}

      <button type="submit" className="button-primary" disabled={submitting}>
        {submitting ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}

export default PostForm;
