const API_URL = 'http://localhost:3000/api/events';

document.addEventListener('DOMContentLoaded', loadEvents);

async function loadEvents() {
  try {
    const response = await fetch(API_URL);
    const events = await response.json();
    const list = document.getElementById('eventsList');
    list.innerHTML = events.map(e => `
      <div class="event-item">
        <div class="event-info">
          <div class="event-name">${e.name}</div>
          <div class="event-details">📍 ${e.location} | 🕐 ${new Date(e.date).toLocaleString()}</div>
        </div>
        <button class="btn-delete" onclick="deleteEvent(${e.id})">Delete</button>
      </div>
    `).join('');
  } catch (error) {
    console.error('Error:', error);
  }
}

async function addEvent() {
  const name = document.getElementById('eventName').value.trim();
  const date = new Date(document.getElementById('eventDate').value).toISOString();
  const location = document.getElementById('eventLocation').value.trim();
  
  if (!name || !date || !location) return;
  
  try {
    await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, date, location })
    });
    document.getElementById('eventName').value = '';
    document.getElementById('eventDate').value = '';
    document.getElementById('eventLocation').value = '';
    loadEvents();
  } catch (error) {
    console.error('Error:', error);
  }
}

async function deleteEvent(id) {
  if (!confirm('Delete this event?')) return;
  try {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    loadEvents();
  } catch (error) {
    console.error('Error:', error);
  }
}
