import { api } from './api';

export async function deletePost(post) {
  if (!window.confirm(`Delete record ${post.id}: ${post.title}?`)) return false;
  await api(`/${post.id}`, { method: 'DELETE' });
  return true;
}
