import React from 'react';

function Header() {
  return <header><h1>Postlight</h1><p>Community stories</p></header>;
}

function PostCard({ post }) {
  return <article>
    <h2>{post.title}</h2>
    <p>{post.body}</p>
  </article>;
}

function PostList({ posts }) {
  return <section>{posts.map(post =>
    <PostCard key={post.id} post={post} />
  )}</section>;
}

const demoPosts = [{ id: 'p1', title: 'Hello', body: 'First post' },
                   { id: 'p2', title: 'Launch', body: 'We shipped it' }];

export default function App() {
  return <main><Header />
    {demoPosts.length ? <PostList posts={demoPosts} /> : <p>No posts yet</p>}
    <Footer />
  </main>;
}

function Footer() {
  return (
    <footer>
      <p>JomHack Coding Bootcamp</p>
      <a href="https://jomhack.com">Visit JomHack</a>
    </footer>
  );
}
