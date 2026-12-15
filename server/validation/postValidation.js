export function validatePost({ title, body, author_name, is_anonymous, category_id }) {
  const errors = {};

  if (!title || !title.trim()) {
    errors.title = 'Title is required';
  } else if (title.trim().length > 150) {
    errors.title = 'Title must be 150 characters or fewer';
  }

  if (!body || !body.trim()) {
    errors.body = 'Body is required';
  } else if (body.trim().length < 10) {
    errors.body = 'Body must be at least 10 characters';
  }

  if (!is_anonymous && (!author_name || !author_name.trim())) {
    errors.author_name = 'Author name is required unless posting anonymously';
  }

  if (!category_id) {
    errors.category_id = 'Category is required';
  }

  return errors;
}