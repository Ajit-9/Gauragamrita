import mongoose from 'mongoose';
import Product from './models/Product.js';
import { products } from './data/products.js';

mongoose.connect('mongodb://127.0.0.1:27017/gauragamrita')
.then(async () => {
  console.log("MongoDB connected. Seeding products...");

  // Clear old products if needed
  await Product.deleteMany({});

  // Insert new products
  await Product.insertMany(products);

  console.log("Products seeded successfully!");
  process.exit();
})
.catch(err => console.error("Error seeding products:", err));