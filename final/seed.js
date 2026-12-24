require('dotenv').config({ quiet: true });
const mongoose = require('mongoose');
const connectDB = require('./db');
const Product = require('./models/Product');

const image = text => `https://placehold.co/600x600/f2f2f2/333333?text=${encodeURIComponent(text)}`;

// P = (98 mod 5) + 8 = 11 products
const products = [
  { name: 'Apple AirPods Pro 3 with MagSafe Charging Case (USB-C)', price: 69900, category: 'Accessories', stock: 12, image: image('AirPods Pro 3'), description: 'Wireless earbuds with active noise cancellation, clear calls and a USB-C charging case.' },
  { name: 'Dell Inspiron 15 (Core i5, 8GB RAM, 512GB SSD)', price: 135000, category: 'Laptops', stock: 7, image: image('Dell Inspiron 15'), description: 'A 15.6-inch everyday laptop for study and office work with fast SSD storage.' },
  { name: 'HP Pavilion 14 (Ryzen 5, 16GB RAM, 512GB SSD)', price: 149500, category: 'Laptops', stock: 3, image: image('HP Pavilion 14'), description: 'A light 14-inch laptop with 16GB RAM for multitasking and programming.' },
  { name: 'Lenovo IdeaPad Slim 3 (Core i3, 8GB RAM, 256GB SSD)', price: 98500, category: 'Laptops', stock: 4, image: image('IdeaPad Slim 3'), description: 'A slim budget laptop for browsing, assignments and online classes.' },
  { name: 'Samsung Galaxy A55 (8GB / 256GB)', price: 119999, category: 'Mobiles', stock: 15, image: image('Galaxy A55'), description: 'A 5G smartphone with a bright AMOLED display and all-day battery.' },
  { name: 'Apple iPhone 14 (128GB)', price: 215000, category: 'Mobiles', stock: 0, image: image('iPhone 14'), description: 'A 6.1-inch iPhone with a dual camera system and 128GB of storage.' },
  { name: 'Xiaomi Redmi Note 13 (8GB / 256GB)', price: 62999, category: 'Mobiles', stock: 20, image: image('Redmi Note 13'), description: 'A value smartphone with a 120Hz display and fast charging.' },
  { name: 'Samsung Galaxy Tab A9+ (4GB / 64GB)', price: 59999, category: 'Tablets', stock: 2, image: image('Galaxy Tab A9+'), description: 'An 11-inch tablet for watching videos, reading and taking notes.' },
  { name: 'Apple iPad 10th Generation (64GB, Wi-Fi)', price: 124999.50, category: 'Tablets', stock: 6, image: image('iPad 10th Gen'), description: 'A 10.9-inch iPad for drawing, study and entertainment.' },
  { name: 'Fitness Smartwatch with AMOLED Display', price: 18500, category: 'Accessories', stock: 9, image: image('Smartwatch'), description: 'Tracks steps, heart rate and sleep, and shows phone notifications.' },
  { name: 'Targus 15.6-inch Laptop Backpack', price: 7999, category: 'Accessories', stock: 25, image: image('Laptop Backpack'), description: 'A padded backpack with space for a 15.6-inch laptop, books and a charger.' }
];

async function seed() {
  await connectDB();
  await Product.deleteMany();
  await Product.insertMany(products);
  console.log(`${products.length} products added`);
  await mongoose.disconnect();
}

seed();
