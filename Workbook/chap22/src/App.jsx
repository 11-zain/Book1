import React, { useState, useEffect } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(value => value + 1)}>
    Practice clicks: {count}
  </button>;
}

function Editor({ onSave }) {
  const [title, setTitle] = useState('');
  function submit(event) {
    event.preventDefault();
    if (!title.trim()) return;
    onSave(title.trim());
    setTitle('');
  }
  return <form onSubmit={submit}>
    <label>Title <input value={title} onChange={e => setTitle(e.target.value)} /></label>
    <button disabled={!title.trim()}>Add practice post</button>
  </form>;
}

function useDocumentTitle(title) {
  useEffect(() => {
    const previous = document.title;
    document.title = title;
    return () => { document.title = previous; };
  }, [title]);
}

function usePosts(url) {
  const [state, setState] = useState({ posts: [], loading: true, error: '' });
  useEffect(() => {
    const controller = new AbortController();
    setState({ posts: [], loading: true, error: '' });
    fetch(url, { signal: controller.signal }).then(response => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.json();
    }).then(posts => setState({ posts, loading: false, error: '' }))
      .catch(error => { if (error.name !== 'AbortError')
        setState({ posts: [], loading: false, error: error.message }); });
    return () => controller.abort();
  }, [url]);
  return state;
}

export default function App() {
  const [practicePosts, setPracticePosts] = useState([]);
  const { posts, loading, error } = usePosts('/lesson-posts');
  useDocumentTitle(`Chapter 22 (${posts.length + practicePosts.length} posts)`);

  return (
    <main>
      <section>
        <Counter />
      </section>

      <section>
        <Editor onSave={title => setPracticePosts(prev => [...prev, title])} />
        <ul>
          {practicePosts.map((item, index) => <li key={index}>{item}</li>)}
        </ul>
      </section>

      <section>
        {loading && <p>Loading posts from backend...</p>}
        {error && <p>Error: {error}</p>}
        {posts.map((post, index) => (
          <article key={post.id ?? index}>
            <h3>{post.title}</h3>
            {post.body && <p>{post.body}</p>}
          </article>
        ))}
      </section>
    </main>
  );
}
