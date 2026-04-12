/**
 * Program 55: Product Catalog
 * GET endpoints with query filtering
 */
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

const products = [
  { id: 1, name: 'Laptop', price: 999, category: 'electronics' },
  { id: 2, name: 'Mouse', price: 29, category: 'electronics' },
  { id: 3, name: 'Desk', price: 299, category: 'furniture' },
  { id: 4, name: 'Chair', price: 199, category: 'furniture' },
  { id: 5, name: 'Monitor', price: 399, category: 'electronics' }
];

app.get('/api/products', (req, res) => {
  const { category, minPrice, maxPrice } = req.query;
  let filtered = products;
  
  if (category) filtered = filtered.filter(p => p.category === category);
  if (minPrice) filtered = filtered.filter(p => p.price >= parseFloat(minPrice));
  if (maxPrice) filtered = filtered.filter(p => p.price <= parseFloat(maxPrice));
  
  res.json(filtered);
});

app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json(product);
});

app.listen(PORT, () => console.log(`✅ Product Catalog on http://localhost:${PORT}`));
