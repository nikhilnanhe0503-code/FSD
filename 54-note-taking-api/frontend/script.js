const API_URL = 'http://localhost:3000/api/notes';

document.addEventListener('DOMContentLoaded', loadNotes);

async function loadNotes() {
  try {
    const response = await fetch(API_URL);
    const notes = await response.json();
    const list = document.getElementById('notesList');
    list.innerHTML = notes.length ? notes.map(n => `
      <div class="note-item">
        <div class="note-title">${n.title}</div>
        <div class="note-content">${n.content}</div>
        <div class="note-actions">
          <button class="btn-delete" onclick="deleteNote(${n.id})">Delete</button>
        </div>
      </div>
    `).join('') : '<p class="empty">No notes yet</p>';
  } catch (error) {
    console.error('Error:', error);
  }
}

async function addNote() {
  const title = document.getElementById('noteTitle').value.trim();
  const content = document.getElementById('noteContent').value.trim();
  
  if (!title || !content) return;
  
  try {
    await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, content })
    });
    document.getElementById('noteTitle').value = '';
    document.getElementById('noteContent').value = '';
    loadNotes();
  } catch (error) {
    console.error('Error:', error);
  }
}

async function deleteNote(id) {
  if (!confirm('Delete this note?')) return;
  try {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    loadNotes();
  } catch (error) {
    console.error('Error:', error);
  }
}
