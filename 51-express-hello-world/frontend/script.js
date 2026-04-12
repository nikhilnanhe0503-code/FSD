// Program 51: Express Hello World - Frontend
const API_URL = 'http://localhost:3000/api';

// Fetch API Info
async function fetchApiInfo() {
  const element = document.getElementById('apiInfo');
  element.innerHTML = '<span class="loading">Loading...</span>';
  
  try {
    const response = await fetch(`${API_URL}`);
    const data = await response.json();
    element.innerHTML = `<pre class="response-data">${JSON.stringify(data, null, 2)}</pre>`;
  } catch (error) {
    element.innerHTML = `<span class="error">Error: ${error.message}</span>`;
  }
}

// Send Message
async function sendMessage() {
  const messageInput = document.getElementById('messageInput');
  const messageResponse = document.getElementById('messageResponse');
  const text = messageInput.value.trim();
  
  if (!text) {
    messageResponse.innerHTML = '<span class="error">Please enter a message</span>';
    return;
  }
  
  messageResponse.innerHTML = '<span class="loading">Sending...</span>';
  
  try {
    const response = await fetch(`${API_URL}/message`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text })
    });
    const data = await response.json();
    
    if (response.ok) {
      messageResponse.innerHTML = `<pre class="response-data success">${JSON.stringify(data, null, 2)}</pre>`;
      messageInput.value = '';
    } else {
      messageResponse.innerHTML = `<span class="error">${data.error}</span>`;
    }
  } catch (error) {
    messageResponse.innerHTML = `<span class="error">Error: ${error.message}</span>`;
  }
}

// Get Greeting
async function greetUser() {
  const nameInput = document.getElementById('nameInput');
  const greetingResponse = document.getElementById('greetingResponse');
  const name = nameInput.value.trim();
  
  if (!name) {
    greetingResponse.innerHTML = '<span class="error">Please enter a name</span>';
    return;
  }
  
  greetingResponse.innerHTML = '<span class="loading">Loading...</span>';
  
  try {
    const response = await fetch(`${API_URL}/greet/${encodeURIComponent(name)}`);
    const data = await response.json();
    greetingResponse.innerHTML = `<pre class="response-data success">${JSON.stringify(data, null, 2)}</pre>`;
    nameInput.value = '';
  } catch (error) {
    greetingResponse.innerHTML = `<span class="error">Error: ${error.message}</span>`;
  }
}
