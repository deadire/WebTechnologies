const express = require('express');
const mongoose = require('mongoose');
const Product = require('../models/Product');

const router = express.Router();

router.get('/', async (req, res) => {
  const products = await Product.find();
  res.render('index', { title: 'Home', products });
});

router.get('/products/:id', async (req, res) => {
  const { id } = req.params;
  // an invalid id would make findById throw, so check it first
  const product = mongoose.isValidObjectId(id) ? await Product.findById(id) : null;
  if (!product) {
    return res.status(404).render('error', {
      title: 'Product not found',
      message: 'Sorry, this product does not exist.'
    });
  }
  res.render('product', { title: product.name, product });
});

module.exports = router;
