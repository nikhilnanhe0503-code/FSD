const API_URL = 'http://localhost:3000/api/products';

document.addEventListener('DOMContentLoaded', loadProducts);

async function loadProducts() {
  try {
    const response = await fetch(API_URL);
    const products = await response.json();
    displayProducts(products);
  } catch (error) {
    console.error('Error:', error);
  }
}

async function filterProducts() {
  const category = document.getElementById('categoryFilter').value;
  const minPrice = document.getElementById('minPrice').value;
  const maxPrice = document.getElementById('maxPrice').value;
  
  let url = `${API_URL}?`;
  if (category) url += `category=${category}&`;
  if (minPrice) url += `minPrice=${minPrice}&`;
  if (maxPrice) url += `maxPrice=${maxPrice}`;
  
  try {
    const response = await fetch(url);
    const products = await response.json();
    displayProducts(products);
  } catch (error) {
    console.error('Error:', error);
  }
}

function displayProducts(products) {
  const list = document.getElementById('productList');
  list.innerHTML = products.map(p => `
    <div class="product-item">
      <div class="product-name">${p.name}</div>
      <div class="product-price">$${p.price}</div>
      <div class="product-category">${p.category}</div>
    </div>
  `).join('') || '<p>No products found</p>';
}
