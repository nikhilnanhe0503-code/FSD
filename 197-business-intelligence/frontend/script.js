const API = 'http://localhost:3000/api/businessintelligence';

document.addEventListener('DOMContentLoaded', load);

async function load() {
  try {
    const res = await fetch(API);
    const items = await res.json();
    const div = document.getElementById('items');
    div.innerHTML = items.length ? items.map(i => `
      <div class="item">
        <div class="item-content">
          <div class="item-title">${i.title || 'Untitled'}</div>
          <div class="item-text">${i.content || i.description || 'No content'}</div>
        </div>
        <button class="btn-del" onclick="del(${i.id})">Delete</button>
      </div>
    `).join('') : '<p>No items</p>';
  } catch (e) { console.error(e); }
}

async function add() {
  const title = document.getElementById('title').value.trim();
  const content = document.getElementById('content').value.trim();
  if (!title) return alert('Title required');
  
  await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, content })
  });
  
  document.getElementById('title').value = '';
  document.getElementById('content').value = '';
  load();
}

async function del(id) {
  if (confirm('Delete?')) {
    await fetch(`${API}/${id}`, { method: 'DELETE' });
    load();
  }
}