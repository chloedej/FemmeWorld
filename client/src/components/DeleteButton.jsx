import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ConfirmDialog from './ConfirmDialog';
import { deletePost } from '../api/client';

function DeleteButton({ postId }) {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState(null);

  async function handleConfirm() {
    if (deleting) return;          // no confirmLabel, so guard here
    setDeleting(true);
    try {
      await deletePost(postId);
      navigate('/');
    } catch (err) {
      setError(err.message);
      setDeleting(false);
      setOpen(false);
    }
  }

  return (
    <>
      <button type="button" className="button-danger" onClick={() => setOpen(true)}>
        Delete
      </button>

      {error && <p className="form-error">{error}</p>}

      {open && (
        <ConfirmDialog
          title="Delete post?"
          message="This will permanently delete the post and all of its comments."
          onConfirm={handleConfirm}
          onCancel={() => setOpen(false)}
        />
      )}
    </>
  );
}

export default DeleteButton;
