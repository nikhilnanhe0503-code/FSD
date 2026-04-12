// Program 53: User Registration - Frontend
const API_URL = 'http://localhost:3000/api/users';

document.addEventListener('DOMContentLoaded', loadUsers);

function switchTab(tab) {
  document.querySelectorAll('.form-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  
  document.getElementById(tab + 'Form').classList.add('active');
  event.target.classList.add('active');
}

async function register() {
  const name = document.getElementById('regName').value.trim();
  const email = document.getElementById('regEmail').value.trim();
  const password = document.getElementById('regPassword').value;
  const msgDiv = document.getElementById('regMessage');
  
  if (!name || !email || !password) {
    msgDiv.className = 'error';
    msgDiv.textContent = 'All fields are required';
    return;
  }
  
  try {
    const response = await fetch(`${API_URL}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password })
    });
    
    const data = await response.json();
    
    if (response.ok) {
      msgDiv.className = 'success';
      msgDiv.textContent = data.message;
      document.getElementById('regName').value = '';
      document.getElementById('regEmail').value = '';
      document.getElementById('regPassword').value = '';
      loadUsers();
    } else {
      msgDiv.className = 'error';
      msgDiv.textContent = data.error;
    }
  } catch (error) {
    msgDiv.className = 'error';
    msgDiv.textContent = 'Error: ' + error.message;
  }
}

async function login() {
  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;
  const msgDiv = document.getElementById('loginMessage');
  
  if (!email || !password) {
    msgDiv.className = 'error';
    msgDiv.textContent = 'Email and password are required';
    return;
  }
  
  try {
    const response = await fetch(`${API_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    
    const data = await response.json();
    
    if (response.ok) {
      msgDiv.className = 'success';
      msgDiv.textContent = `Login successful! Welcome ${data.user.name}`;
      document.getElementById('loginEmail').value = '';
      document.getElementById('loginPassword').value = '';
    } else {
      msgDiv.className = 'error';
      msgDiv.textContent = data.error;
    }
  } catch (error) {
    msgDiv.className = 'error';
    msgDiv.textContent = 'Error: ' + error.message;
  }
}

async function loadUsers() {
  try {
    const response = await fetch(API_URL);
    const users = await response.json();
    
    const usersList = document.getElementById('usersList');
    if (!usersList.querySelector('h2')) {
      usersList.innerHTML = '<h2>Registered Users:</h2>';
    }
    
    const itemsDiv = usersList.querySelector('.users-items') || document.createElement('div');
    itemsDiv.className = 'users-items';
    itemsDiv.innerHTML = users.map(u => 
      `<div class="user-item"><strong>${u.name}</strong> - <em>${u.email}</em></div>`
    ).join('');
    
    if (!usersList.querySelector('.users-items')) {
      usersList.appendChild(itemsDiv);
    }
  } catch (error) {
    console.error('Error loading users:', error);
  }
}
