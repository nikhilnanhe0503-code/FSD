const API_URL = 'http://localhost:3000/api/comments';

document.addEventListener('DOMContentLoaded', loadComments);

async function loadComments() {
  try {
    const response = await fetch(API_URL);
    const comments = await response.json();
    const list = document.getElementById('commentsList');
    list.innerHTML = comments.map(c => `
      <div class="comment-item">
        <div class="comment-author">${c.authorId}</div>
        <div class="comment-text">${c.text}</div>
        <div class="comment-time">${new Date(c.createdAt).toLocaleString()}</div>
        ${c.replies.length > 0 ? `<div class="replies">${c.replies.map(r => `
          <div class="reply-item">
            <strong>${r.authorId}</strong>: ${r.text}
          </div>
        `).join('')}</div>` : ''}
      </div>
    `).join('');
  } catch (error) {
    console.error('Error:', error);
  }
}

async function postComment() {
  const author = document.getElementById('authorInput').value.trim();
  const text = document.getElementById('commentInput').value.trim();
  
  if (!author || !text) return;
  
  try {
    await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, authorId: author })
    });
    document.getElementById('authorInput').value = '';
    document.getElementById('commentInput').value = '';
    loadComments();
  } catch (error) {
    console.error('Error:', error);
  }
}
