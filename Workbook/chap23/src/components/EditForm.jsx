import { useState } from 'react';

export default function EditForm({ post, onUpdate, onCancel, busy }) {
  const [title, setTitle] = useState(post.title);

  async function submit(event) {
    event.preventDefault();
    await onUpdate(post.id, title.trim());
  }

  return (
    <section>
      <h2>Edit record {post.id}</h2>
      <form onSubmit={submit}>
        <label>
          Edited title
          <input
            value={title}
            maxLength={160}
            required
            onChange={event => setTitle(event.target.value)}
          />
        </label>
        <button disabled={busy || !title.trim()}>Save changes</button>
        <button type="button" onClick={onCancel} disabled={busy}>Cancel edit</button>
      </form>
    </section>
  );
}
