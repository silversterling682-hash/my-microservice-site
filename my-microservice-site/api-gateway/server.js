const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const cors = require('cors');

const app = express();
app.use(cors());

const PORT = 3003;

// Proxy to Product Service
app.use('/api/products', createProxyMiddleware({
  target: 'http://localhost:3002',
  changeOrigin: true,
}));

// Proxy to User Service
app.use('/api/users', createProxyMiddleware({
  target: 'http://localhost:127.0.0.1:3001',
  changeOrigin: true,
}));

app.listen(PORT, () => {
  console.log(`API Gateway running on Port ${PORT}`);
});