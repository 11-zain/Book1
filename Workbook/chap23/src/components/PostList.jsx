import { api } from '../lib/api';

export function readPosts(signal) {
  return api('', { signal });
}

export default function PostList({ posts, loading, busy, onRead, onEdit, onDelete }) {
  if (loading) return <p role="status">Loading records...</p>;
  if (!posts.length) return <p>No records yet. Create your first title.</p>;
  return (
    <section>
      <h2>Stored titles</h2>
      <ul>
        {posts.map(post => (
          <li key={post.id}>
            <span>{post.id}: {post.title}</span>{' '}
            <button disabled={busy} onClick={() => onRead(post.id)}>Read</button>
            <button disabled={busy} onClick={() => onEdit(post)}>Edit</button>
            <button disabled={busy} onClick={() => onDelete(post)}>Delete</button>
          </li>
        ))}
      </ul>
    </section>
  );
}
