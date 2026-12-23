import { useState } from 'react';

export default function CreateForm({ onCreate, busy }) {
  const [title, setTitle] = useState('');

  async function submit(event) {
    event.preventDefault();
    const saved = await onCreate(title.trim());
    if (saved) setTitle('');
  }

  return (
    <section>
      <h2>Create a record</h2>
      <form onSubmit={submit}>
        <label>
          New title
          <input
            value={title}
            maxLength={160}
            required
            onChange={event => setTitle(event.target.value)}
          />
        </label>
        <button disabled={busy || !title.trim()}>Create</button>
      </form>
    </section>
  );
}
