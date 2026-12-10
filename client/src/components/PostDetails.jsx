import { useParams } from "react-router-dom";

function PostDetails() {
  const { id } = useParams();

  return (
    <div className="container">
      <h1>Post Details</h1>
      <p>Viewing post number: {id}</p>
    </div>
  );
}

export default PostDetails;