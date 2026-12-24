require('dotenv').config({ quiet: true });
const path = require('path');
const express = require('express');
const session = require('express-session');
const flash = require('connect-flash');
const connectDB = require('./db');

const app = express();
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// available in every EJS view
app.locals.noImage = 'https://placehold.co/600x600/f2f2f2/333333?text=No+Image';
app.locals.formatPrice = price => 'Rs ' + price.toLocaleString('en-US', {
  minimumFractionDigits: 2, maximumFractionDigits: 2
});

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: false })); // reads form data into req.body
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true }
}));
app.use(flash());

app.use('/', require('./routes/shop'));
app.use('/admin', require('./routes/admin'));

// no route matched
app.use((req, res) => {
  res.status(404).render('error', { title: 'Page not found', message: 'Sorry, this page does not exist.' });
});

// error handler: four parameters, always last
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).render('error', { title: 'Something went wrong', message: 'Please try again later.' });
});

const PORT = process.env.PORT || 3000;
connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
});
