import React, { useState, useEffect } from 'react';
import logo from './assets/images.jpg';
function Home() {
  const [current, setCurrent] = useState(0);

  const images = [
    'https://via.placeholder.com/900x400?text=Big+Sale+1',
    'https://via.placeholder.com/900x400?text=Big+Sale+2',
    'https://via.placeholder.com/900x400?text=Big+Sale+3',
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="app">
      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">ShopEasy</h2>
        <ul className="nav-links">
          <li>Home</li>
          <li>Products</li>
          <li>About</li>
          <li>Contact</li>
        </ul>
      </nav>

      {/* Image Slider */}
      <div className="slider">
        <img src={[logo]} alt="Sale Banner" />
      </div>

      {/* Home Page Content */}
      <section className="home">
        <h1>Welcome to ShopEasy!</h1>
        <p>Your one-stop shop for all your fashion and lifestyle needs.</p>

        <h2>Featured Products</h2>
        <div className="products">
          <div className="product-card">
            <img src="https://www.google.com/search?sca_esv=d07a5e3d0f6687b2&rlz=1C1OPNX_enPK1153PK1154&sxsrf=AE3TifM2bndWVn8Ol0TyHIcuezP_Mfbu3w:1760331062937&udm=2&fbs=AIIjpHxU7SXXniUZfeShr2fp4giZ1Y6MJ25_tmWITc7uy4KIemkjk18Cn72Gp24fGkjjh6w0Scodj_KwyDDcIrPkvfwX4jCgAeFUNGY7jCQlAwvnlPzhoNA6V4THM5eL2Nko9V_F4w8Xj-O2LBRDfVbp7HveD4A41p-uNtbW_gEVHCavsBLmKrcz8qOfPFzFM-8cbBcm3uHL&q=shopeasy+products+image&sa=X&ved=2ahUKEwiF98WdsKCQAxULYKQEHQ4VN7sQtKgLegQIERAB&biw=1366&bih=641&dpr=1#vhid=-izDfycGF6QI8M&vssid=mosaic" alt="./src/assets/bag.jpg" />
            <h3>bags.jpg</h3>
            <p>3000 Rs</p>
          </div>
          <div className="product-card">
            <img src="https://via.placeholder.com/200x200?text=T-Shirt" alt="T-Shirt" />
            <h3>Casual T-Shirt</h3>
            <p>$19.99</p>
          </div>
          <div className="product-card">
            <img src="https://via.placeholder.com/200x200?text=Watch" alt="Watch" />
            <h3>Smart Watch</h3>
            <p>$99.99</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© {new Date().getFullYear()} ShopEasy. All rights reserved.</p>
      </footer>

      {/* Inline Styles */}
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        body, html, .app {
          font-family: Arial, sans-serif;
        }
        .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem 2rem;
          background-color: #333;
          color: white;
        }
        .logo {
          font-size: 24px;
        }
        .nav-links {
          list-style: none;
          display: flex;
          gap: 20px;
        }
        .nav-links li {
          cursor: pointer;
          transition: color 0.3s;
        }
        .nav-links li:hover {
          color: #f0a500;
        }
        .slider {
          width: 100%;
          text-align: center;
          overflow: hidden;
        }
        .slider img {
          width: 100%;
          max-height: 400px;
          object-fit: cover;
          transition: opacity 0.5s ease-in-out;
        }
        .home {
          padding: 2rem;
          text-align: center;
        }
        .home h1 {
          margin-bottom: 1rem;
        }
        .home p {
          margin-bottom: 2rem;
          font-size: 1.2rem;
        }
        .products {
          display: flex;
          justify-content: center;
          gap: 20px;
          flex-wrap: wrap;
        }
        .product-card {
          border: 1px solid #ddd;
          padding: 1rem;
          border-radius: 8px;
          width: 200px;
          text-align: center;
          transition: box-shadow 0.3s;
        }
        .product-card:hover {
          box-shadow: 0 4px 8px rgba(0,0,0,0.1);
        }
        .product-card img {
          width: 100%;
          height: 200px;
          object-fit: cover;
          margin-bottom: 10px;
        }
        .product-card h3 {
          margin-bottom: 5px;
        }
        .footer {
          background-color: #333;
          color: white;
          padding: 1rem;
          text-align: center;
          margin-top: 40px;
        }
      `}</style>
    </div>
  );
}

export default Home;
