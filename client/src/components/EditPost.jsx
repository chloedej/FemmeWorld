import { useParams } from "react-router-dom";

function EditPost() {
  const { id } = useParams();

  return (
    <div className="container">
      <h1>Edit Post</h1>
      <p>Editing post number: {id}</p>
    </div>
  );
}

export default EditPost;