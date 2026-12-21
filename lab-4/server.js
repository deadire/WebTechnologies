const path = require('path');
const express = require('express');

const products = [
  { id: 1, name: 'Apple AirPods Pro 3', price: 69900 },
  { id: 2, name: 'Dell Inspiron 15', price: 135000 },
  { id: 3, name: 'HP Pavilion 14', price: 149500 },
  { id: 4, name: 'Samsung Galaxy A55', price: 119999 },
  { id: 5, name: 'Apple iPhone 14', price: 215000 },
  { id: 6, name: 'Fitness Smartwatch', price: 18500 }
];

const app = express();

app.get('/api/products', (req, res) => {
  res.status(200).json(products);
});

app.use(express.static(path.join(__dirname, 'public')));

app.listen(3000, () => console.log('Server running at http://localhost:3000'));
