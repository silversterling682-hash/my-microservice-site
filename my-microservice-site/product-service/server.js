const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const PORT = 3002;

// Sample Products
const products = [
  { id: 1, name: "Wireless Headphones", price: 99.99 },
  { id: 2, name: "Smart Watch", price: 199.99 },
  { id: 3, name: "Bluetooth Speaker", price: 49.99 },
  { id: 4, name: "Laptop Backpack", price: 39.99 },
  { id: 5, name: "Mechanical Keyboard", price: 89.99 },
  { id: 6, name: "Wireless Mouse", price: 25.99 },
  { id: 7, name: "Portable Charger 20000mAh", price: 35.50 },
  { id: 8, name: "HD Webcam", price: 59.99 },
  { id: 9, name: "Gaming Mouse Pad", price: 19.99 },
  { id: 10, name: "USB-C Hub", price: 45.00 },
  { id: 11, name: "Noise Cancelling Earbuds", price: 129.99 },
  { id: 12, name: "Fitness Tracker Band", price: 79.99 },
  { id: 13, name: "Smartphone Tripod", price: 29.99 },
  { id: 14, name: "LED Desk Lamp", price: 34.50 },
  { id: 15, name: "External SSD 1TB", price: 149.99 }
];

app.get('/', (req, res) => {
  res.send('Product Service Running 📦');
});

app.get('/api/products', (req, res) => {
  res.json(products);
});

app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id == req.params.id);
  if(product) res.json(product);
  else res.status(404).json({message:"Not found"});
});

app.listen(PORT, () => {
  console.log(`Product Service running on Port ${PORT}`);
});