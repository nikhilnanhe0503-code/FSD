document.addEventListener('DOMContentLoaded', loadPosts);

async function loadPosts() {
  try {
    const response = await fetch('http://localhost:3000/api/posts');
    const posts = await response.json();
    const list = document.getElementById('postsList');
    list.innerHTML = posts.map(p => `
      <div class="post-item">
        <div class="post-title">${p.title}</div>
        <div class="post-meta">By ${p.author} on ${new Date(p.createdAt).toLocaleDateString()}</div>
        <div class="post-content">${p.content}</div>
      </div>
    `).join('');
  } catch (error) {
    console.error('Error:', error);
  }
}
