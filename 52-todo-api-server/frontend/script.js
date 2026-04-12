// Program 52: TODO API Server - Frontend
const API_URL = 'http://localhost:3000/api/todos';

// Load todos on page load
document.addEventListener('DOMContentLoaded', loadTodos);

// Load all todos
async function loadTodos() {
  try {
    const response = await fetch(API_URL);
    const todos = await response.json();
    
    const todoList = document.getElementById('todoList');
    todoList.innerHTML = '';
    
    if (todos.length === 0) {
      todoList.innerHTML = '<p class="empty-message">No todos yet. Add one to get started!</p>';
      return;
    }
    
    todos.forEach(todo => {
      const div = document.createElement('div');
      div.className = `todo-item ${todo.completed ? 'completed' : ''}`;
      div.innerHTML = `
        <div class="todo-content">
          <input type="checkbox" ${todo.completed ? 'checked' : ''} 
                 onchange="toggleTodo(${todo.id}, this.checked)">
          <span class="todo-text">${escapeHtml(todo.title)}</span>
        </div>
        <div class="todo-actions">
          <button class="btn-delete" onclick="deleteTodo(${todo.id})">Delete</button>
        </div>
      `;
      todoList.appendChild(div);
    });
  } catch (error) {
    console.error('Error loading todos:', error);
  }
}

// Add new todo
async function addTodo() {
  const input = document.getElementById('todoInput');
  const title = input.value.trim();
  
  if (!title) return;
  
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title })
    });
    
    if (response.ok) {
      input.value = '';
      loadTodos();
    }
  } catch (error) {
    console.error('Error adding todo:', error);
  }
}

// Toggle todo completion
async function toggleTodo(id, completed) {
  try {
    await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed })
    });
    loadTodos();
  } catch (error) {
    console.error('Error updating todo:', error);
  }
}

// Delete todo
async function deleteTodo(id) {
  if (!confirm('Are you sure you want to delete this todo?')) return;
  
  try {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    loadTodos();
  } catch (error) {
    console.error('Error deleting todo:', error);
  }
}

// Helper function to escape HTML
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
