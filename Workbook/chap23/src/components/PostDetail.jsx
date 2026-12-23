export default function PostDetail({ post, onClose }) {
  if (!post) return null;

  return (
    <section>
      <h2>Record detail</h2>
      <p>ID: {post.id}</p>
      <p>Title: {post.title}</p>
      <button type="button" onClick={onClose}>Close</button>
    </section>
  );
}
