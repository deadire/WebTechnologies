const express = require('express');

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

router.get('/products', (req, res) => {
  res.render('admin/products', { title: 'Manage Products' });
});

module.exports = router;
