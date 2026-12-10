function EmptyState({ message = "Nothing to display yet." }) {
  return (
    <div className="empty-state">
      <h3>It's a little quiet here!</h3>
      <p>{message}</p>
    </div>
  );
}

export default EmptyState;