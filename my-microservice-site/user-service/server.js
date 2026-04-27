const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const app = express();

app.use(cors());
app.use(express.json());

const PORT = 3001;
const JWT_SECRET = "my_secure_key"; // SAME KEY as Order Service!

// Mock Database
const users = [
  { id: 1, name: "Phyline", email: "phyline@test.com", password: "123456" }
];

// --------------------------
// ROUTES
// --------------------------

app.get('/', (req, res) => {
  res.send('User Service Running 👤');
});

// Get User Data
app.get('/api/users/:id', (req, res) => {
  const user = users.find(u => u.id == req.params.id);
  if (user) {
    res.json({ id: user.id, name: user.name, email: user.email });
  } else {
    res.status(404).json({ message: "User not found" });
  }
});

// LOGIN & GET TOKEN
app.post('/api/users/login', (req, res) => {
  const { email, password } = req.body;

  // Find user
  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    return res.status(400).json({ error: "Email or Password is wrong!" });
  }

  // Create Token
  const token = jwt.sign(
    { id: user.id, email: user.email },
    JWT_SECRET,
    { expiresIn: '1h' }
  );

  res.json({
    message: "Login Success!",
    token: token,
    user: { name: user.name, email: user.email }
  });
});

app.listen(PORT, () => {
  console.log(`User Service running on Port ${PORT}`);
});