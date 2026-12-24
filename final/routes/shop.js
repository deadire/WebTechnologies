const express = require('express');
const mongoose = require('mongoose');
const Product = require('../models/Product');

const router = express.Router();

const PER_PAGE = 6;  // S = (98 mod 4) + 4
const LOW_STOCK = 4; // L = (98 mod 6) + 2

// _id decides the order when two products have the same price or date
const SORTS = {
  newest: { createdAt: -1, _id: -1 },
  price_asc: { price: 1, _id: 1 },
  price_desc: { price: -1, _id: 1 }
};

// puts a \ before special characters, so "(" is searched as a normal character
const escapeRegex = text => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

router.get('/', async (req, res) => {
  const q = String(req.query.q || '').trim();
  const category = String(req.query.category || '');
  const sort = Object.keys(SORTS).includes(req.query.sort) ? req.query.sort : 'newest';

  const filter = {};
  if (q) filter.name = { $regex: escapeRegex(q), $options: 'i' };
  if (category) filter.category = category;

  const total = await Product.countDocuments(filter);
  const totalPages = Math.ceil(total / PER_PAGE) || 1;
  let page = parseInt(req.query.page) || 1;
  if (page < 1) page = 1;
  if (page > totalPages) page = totalPages;

  const products = await Product.find(filter)
    .sort(SORTS[sort])
    .skip((page - 1) * PER_PAGE)
    .limit(PER_PAGE);
  const categories = await Product.distinct('category');

  // keeps q, category and sort in every page link
  const pageLink = n => '/?' + new URLSearchParams({ q, category, sort, page: n }) + '#products';

  res.render('index', {
    title: 'Home', products, categories, q, category, sort,
    page, total, totalPages, pageLink, lowStock: LOW_STOCK
  });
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
