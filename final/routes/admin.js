const express = require('express');
const mongoose = require('mongoose');
const Product = require('../models/Product');

const router = express.Router();

// the admin views use isAdmin to decide if the Logout button is shown
router.use((req, res, next) => {
  res.locals.isAdmin = req.session.isAdmin;
  next();
});

function requireAdmin(req, res, next) {
  if (req.session.isAdmin) return next();
  req.flash('error', 'Please log in first');
  res.redirect('/admin/login');
}

router.get('/login', (req, res) => {
  res.render('admin/login', { title: 'Admin Login', error: req.flash('error') });
});

router.post('/login', (req, res) => {
  const password = req.body?.password;
  if (password && password === process.env.ADMIN_PASSWORD) {
    req.session.isAdmin = true;
    return res.redirect('/admin/products');
  }
  res.status(401).render('admin/login', { title: 'Admin Login', error: 'Wrong password' });
});

// every route below this line needs a logged in admin
router.use(requireAdmin);

router.post('/logout', (req, res, next) => {
  req.session.destroy(err => {
    if (err) return next(err);
    res.redirect('/admin/login');
  });
});

// runs for every route that has :id in it
router.param('id', (req, res, next, id) => {
  if (!mongoose.isValidObjectId(id)) return notFound(res);
  next();
});

function notFound(res) {
  res.status(404).render('error', {
    title: 'Product not found',
    message: 'Sorry, this product does not exist.'
  });
}

// takes only the fields we allow; an empty stock box is ignored
function readForm(req) {
  const { name, price, category, image, description, stock } = req.body ?? {};
  return { name, price, category, image, description, stock: stock || undefined };
}

// checks the data against the Product schema and returns all the error messages
async function getErrors(data) {
  try {
    await new Product(data).validate();
    return [];
  } catch (err) {
    return Object.values(err.errors).map(e => e.message);
  }
}

function showForm(res, title, action, product, errors = []) {
  const categories = Product.schema.path('category').enumValues;
  res.status(errors.length ? 422 : 200)
    .render('admin/form', { title, action, product, errors, categories });
}

router.get('/products', async (req, res) => {
  const products = await Product.find().sort({ createdAt: -1, _id: -1 });
  res.render('admin/products', { title: 'Manage Products', products, success: req.flash('success') });
});

router.get('/products/new', (req, res) => {
  showForm(res, 'Add Product', '/admin/products', {});
});

router.post('/products', async (req, res) => {
  const data = readForm(req);
  const errors = await getErrors(data);
  if (errors.length) return showForm(res, 'Add Product', '/admin/products', req.body ?? {}, errors);

  await Product.create(data);
  req.flash('success', 'Product created');
  res.redirect('/admin/products');
});

router.get('/products/:id/edit', async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return notFound(res);
  showForm(res, 'Edit Product', `/admin/products/${product.id}`, product);
});

router.post('/products/:id', async (req, res) => {
  const { id } = req.params;
  if (!await Product.exists({ _id: id })) return notFound(res);

  const data = readForm(req);
  const errors = await getErrors(data);
  if (errors.length) return showForm(res, 'Edit Product', `/admin/products/${id}`, req.body ?? {}, errors);

  await Product.findByIdAndUpdate(id, data, { runValidators: true });
  req.flash('success', 'Product updated');
  res.redirect('/admin/products');
});

router.post('/products/:id/delete', async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) return notFound(res);
  req.flash('success', 'Product deleted');
  res.redirect('/admin/products');
});

module.exports = router;
