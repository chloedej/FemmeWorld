export function validatePost({ title, content, author_name, is_anonymous, category_id }) {
  const errors = {};

  if (!title || !title.trim()) {
    errors.title = 'Title is required';
  } else if (title.trim().length > 150) {
    errors.title = 'Title must be 150 characters or fewer';
  }

  if (!content || !content.trim()) {
    errors.content = 'Content is required';
  } else if (content.trim().length < 10) {
    errors.content = 'Content must be at least 10 characters';
  }

  if (!is_anonymous && (!author_name || !author_name.trim())) {
    errors.author_name = 'Author name is required unless posting anonymously';
  }

  if (!category_id) {
    errors.category_id = 'Category is required';
  }

  return errors;
}
