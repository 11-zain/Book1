import { useEffect, useState } from 'react';
import { api } from './lib/api';
import { deletePost } from './lib/deletePost';
import { useRequest } from './hooks/useRequest';
import PostList, { readPosts } from './components/PostList';
import CreateForm from './components/CreateForm';
import EditForm from './components/EditForm';
import PostDetail from './components/PostDetail';

export default function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [editing, setEditing] = useState(null);
  const [detail, setDetail] = useState(null);
  const { busy, error, message, run } = useRequest();

  useEffect(() => {
    const controller = new AbortController();
    readPosts(controller.signal)
      .then(setPosts)
      .catch(failure => {
        if (failure.name !== 'AbortError') setLoadError(failure.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, []);

  async function refresh() {
    setPosts(await api());
    setLoadError('');
  }

  async function create(title) {
    return run(async () => {
      const saved = await api('', { method: 'POST', body: JSON.stringify({ title }) });
      setPosts(current => [...current, saved]);
      return saved;
    }, 'Record created.');
  }

  async function update(id, title) {
    return run(async () => {
      const saved = await api(`/${id}`, { method: 'PUT', body: JSON.stringify({ title }) });
      setPosts(current => current.map(post => post.id === id ? saved : post));
      if (detail?.id === id) setDetail(saved);
      setEditing(null);
      return saved;
    }, 'Record updated.');
  }

  async function remove(post) {
    return run(async () => {
      if (!await deletePost(post)) return false;
      setPosts(current => current.filter(item => item.id !== post.id));
      if (editing?.id === post.id) setEditing(null);
      if (detail?.id === post.id) setDetail(null);
      return true;
    }, 'Record deleted.');
  }

  async function read(id) {
    await run(async () => {
      const post = await api(`/${id}`);
      setDetail(post);
      return post;
    });
  }

  return (
    <main>
      <h1>JomCode title CRUD</h1>
      <p>React + Chapter 15 FastAPI + PostgreSQL</p>
      <p role="alert">{error || loadError}</p>
      <p role="status">{busy ? 'Working...' : message}</p>
      <button disabled={busy || loading} onClick={() => run(refresh)}>Refresh list</button>
      <CreateForm onCreate={create} busy={busy || loading} />
      {editing && (
        <EditForm
          key={editing.id}
          post={editing}
          onUpdate={update}
          onCancel={() => setEditing(null)}
          busy={busy}
        />
      )}
      <PostList
        posts={posts}
        loading={loading}
        busy={busy}
        onRead={read}
        onEdit={setEditing}
        onDelete={remove}
      />
      <PostDetail post={detail} onClose={() => setDetail(null)} />
    </main>
  );
}
