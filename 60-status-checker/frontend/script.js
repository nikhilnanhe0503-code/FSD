async function checkStatus() {
  try {
    const response = await fetch('http://localhost:3000/api/services');
    const services = await response.json();
    const statusDiv = document.getElementById('status');
    
    statusDiv.innerHTML = services.map(s => `
      <div class="status-item ${s.status === 'offline' ? 'offline' : ''}">
        <div>
          <div class="status-name">${s.name}</div>
          <div class="status-uptime">Uptime: ${s.uptime}</div>
        </div>
        <div class="status-badge ${s.status === 'offline' ? 'offline' : ''}">${s.status.toUpperCase()}</div>
      </div>
    `).join('');
  } catch (error) {
    document.getElementById('status').innerHTML = `<p style="color: red;">Error checking status: ${error.message}</p>`;
  }
}
