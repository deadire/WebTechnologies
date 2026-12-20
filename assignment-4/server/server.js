const path = require('path');
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const seed = require('./seed');

const SECRET = process.env.JWT_SECRET || 'dev-secret';
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const isText = value => typeof value === 'string' && value !== '';

const Product = mongoose.model('Product', new mongoose.Schema({
  id: Number, name: String, price: Number, oldPrice: Number, image: String, link: String
}));
const User = mongoose.model('User', new mongoose.Schema({
  name: String, email: { type: String, unique: true }, passwordHash: String
}));
const Order = mongoose.model('Order', new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  items: [{ id: Number, qty: Number, price: Number }],
  total: Number,
  createdAt: { type: Date, default: Date.now }
}));

const app = express();
app.use(express.json());

app.use('/api', (req, res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.originalUrl}`);
  next();
});

function requireAuth(req, res, next) {
  const token = (req.headers.authorization || '').replace('Bearer ', '');
  try {
    req.userId = jwt.verify(token, SECRET).id;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Please log in first' });
  }
}

app.get('/api/products', async (req, res) => {
  res.json(await Product.find({}, '-_id -__v').sort('id'));
});

app.get('/api/products/:id', async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ error: 'Invalid product id' });
  }
  const product = await Product.findOne({ id }, '-_id -__v');
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  res.json(product);
});

app.post('/api/auth/register', async (req, res) => {
  const { name, email, password } = req.body ?? {};
  if (![name, email, password].every(isText) || password.length < 6 || !EMAIL.test(email)) {
    return res.status(400).json({ error: 'Enter a name, a valid email and a password of at least 6 characters' });
  }
  if (await User.exists({ email })) {
    return res.status(409).json({ error: 'This email is already registered' });
  }
  const passwordHash = await bcrypt.hash(password, 10);
  await User.create({ name, email, passwordHash });
  res.status(201).json({ message: 'Account created' });
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body ?? {};
  if (![email, password].every(isText)) {
    return res.status(400).json({ error: 'Email and password are required' });
  }
  const user = await User.findOne({ email });
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    return res.status(401).json({ error: 'Wrong email or password' });
  }
  const token = jwt.sign({ id: user.id }, SECRET, { expiresIn: '1h' });
  res.json({ token, name: user.name });
});

app.post('/api/orders', requireAuth, async (req, res) => {
  const items = req.body?.items;
  const valid = Array.isArray(items) && items.length > 0 &&
    items.every(i => Number.isInteger(i.id) && Number.isInteger(i.qty) && i.qty > 0);
  if (!valid) {
    return res.status(400).json({ error: 'The cart is empty or invalid' });
  }
  const products = await Product.find({ id: { $in: items.map(i => i.id) } });
  const lines = items.map(i => ({ id: i.id, qty: i.qty, price: products.find(p => p.id === i.id)?.price }));
  if (lines.some(l => l.price === undefined)) {
    return res.status(400).json({ error: 'The cart has an unknown product' });
  }
  const total = lines.reduce((sum, l) => sum + l.price * l.qty, 0);
  const order = await Order.create({ user: req.userId, items: lines, total });
  res.status(201).json({ orderId: order.id, total });
});

app.use(express.static(path.join(__dirname, '..', 'public')));

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: 'Something went wrong' });
});

async function init() {
  await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/myshop', {
    serverSelectionTimeoutMS: 5000
  });
  if ((await Product.countDocuments()) === 0) {
    await Product.insertMany(seed);
  }
}

init()
  .then(() => app.listen(3000, () => console.log('Server running at http://localhost:3000')))
  .catch(err => console.error('Could not connect to MongoDB:', err.message));
