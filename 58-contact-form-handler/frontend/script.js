async function submitForm(event) {
  event.preventDefault();
  
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const phone = document.getElementById('phone').value;
  const message = document.getElementById('message').value;
  const msgDiv = document.getElementById('message');
  
  try {
    const response = await fetch('http://localhost:3000/api/contact/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, phone, message })
    });
    
    const data = await response.json();
    
    if (response.ok) {
      msgDiv.className = 'success';
      msgDiv.textContent = data.message;
      event.target.reset();
    } else {
      msgDiv.className = 'error';
      msgDiv.textContent = data.error;
    }
  } catch (error) {
    msgDiv.className = 'error';
    msgDiv.textContent = 'Error: ' + error.message;
  }
}
