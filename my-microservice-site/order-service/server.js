const express = require('express');
const cors = require('cors');
const axios = require('axios');
const jwt = require('jsonwebtoken');
const app = express();

app.use(cors());
app.use(express.json());

const PORT = 3004; // New Port
const JWT_SECRET = "my_secure_key"; // Keep this safe!

// --------------------------
// MIDDLEWARE: Check if User is Logged In
// --------------------------
function verifyToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.status(401).json({ error: "Access Denied" });

  try {
    const verified = jwt.verify(token, JWT_SECRET);
    req.user = verified;
    next();
  } catch (err) {
    res.status(400).json({ error: "Invalid Token" });
  }
}

// --------------------------
// ROUTES
// --------------------------

app.get('/', (req, res) => {
  res.send('Order Service is Running! 🏗️');
});

// Create New Order
app.post('/api/orders', verifyToken, async (req, res) => {
  
  // 1. Get data from request
  const { productId, quantity } = req.body;
  const userId = req.user.id; // Comes from the Token

  try {
    // 2. Check Product exists (Call Product Service)
    const productResponse = await axios.get('http://localhost:3002/api/products/' + productId);
    const product = productResponse.data;

    // 3. Create Order Object
    const order = {
      orderId: Math.floor(Math.random() * 10000),
      userId: userId,
      productName: product.name,
      price: product.price,
      quantity: quantity,
      total: product.price * quantity
    };

    // 4. Send Response
    res.json({
      message: "Order Created Successfully!",
      order: order
    });

  } catch (error) {
    res.status(404).json({ error: "Product not found or Service Down" });
  }
});

app.listen(PORT, () => {
  console.log(`Order Service running on Port ${PORT}`);
});