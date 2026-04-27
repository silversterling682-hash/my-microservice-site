import { useState, useEffect } from 'react';
import './App.css';
import axios from 'axios';

function App() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    axios.get('http://localhost:3002/api/products')
      .then(res => {
        console.log("Products loaded:", res.data); // Check console
        setProducts(res.data);
        setFilteredProducts(res.data);
      })
      .catch(err => console.log("Error loading products:", err));
  }, []);

  const handleSearch = (e) => {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);
    
    const results = products.filter(product => 
      product.name.toLowerCase().includes(term)
    );
    setFilteredProducts(results);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:3003/api/users/login', { email, password });
      setUser(res.data.user);
      localStorage.setItem('token', res.data.token);
      alert('Login Successful! ✅');
    } catch (err) {
      alert('Login Failed ❌');
    }
  };

  return (
    <div className="App">
      {/* NAVBAR WITH SEARCH INSIDE */}
      <nav className="navbar">
        <div className="nav-container">
          <h1 className="logo">MyShop 🛍️</h1>
          
          {/* 🔍 PROFESSIONAL SEARCH BAR */}
          <div className="search-box">
            <input 
              type="text" 
              placeholder="Search products, brands and categories..." 
              value={searchTerm}
              onChange={handleSearch}
            />
            <button className="search-btn">🔍</button>
          </div>

          <div className="nav-links">
            {user ? <span>Welcome, {user.name} 👋</span> : <button className="btn signin-btn">Sign In</button>}
          </div>
        </div>
      </nav>

      {/* HERO */}
      <header className="hero">
        <h2>Best Products, Best Prices</h2>
        <p>Shop the latest trends with secure checkout</p>
      </header>

      {/* LOGIN */}
      {!user && (
        <section className="login-section">
          <div className="form-card">
            <h3>Login to your Account</h3>
            <form onSubmit={handleLogin}>
              <input type="email" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} required />
              <input type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} required />
              <button type="submit" className="btn primary full-width">Login</button>
            </form>
          </div>
        </section>
      )}

      {/* PRODUCTS - NOW THEY WILL SHOW FOR SURE */}
      <section className="products-section">
        <h3>All Products ({filteredProducts.length})</h3>
        
        {filteredProducts.length === 0 ? (
          <p className="no-products">No products found 😔</p>
        ) : (
          <div className="products-grid">
            {filteredProducts.map(product => (
              <div key={product.id} className="product-card">
                <img src={`https://picsum.photos/seed/${product.id}/300/300`} alt={product.name} className="product-img" />
                <h4>{product.name}</h4>
                <p className="price">KSh {product.price}</p>
                <button className="btn small add-cart">Add to Cart</button>
              </div>
            ))}
          </div>
        )}
      </section>

      <footer className="footer">
        <p>© 2026 MyShop. Secure Payments | Fast Delivery</p>
      </footer>
    </div>
  );
}

export default App;