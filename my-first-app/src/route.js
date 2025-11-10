import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

function Home() {
  return <h1>Home Page</h1>;
}

function About() {
  return <h1>About Page</h1>;
}

function Contact() {
  return <h1>Contact Page</h1>;
}

function Front() {
  return (
    <BrowserRouter>
      {/* Navigation */}
      <nav
        style={{
          backgroundColor: '#f0f0f0',
          padding: '10px',
          textAlign: 'center',
        }}
      >
        <Link
          to="/"
          style={{
            margin: '0 10px',
            textDecoration: 'none',
            color: 'blue',
            fontWeight: 'bold',
          }}
        >
          Home
        </Link>
        <span>|</span>
        <Link
          to="/about"
          style={{
            margin: '0 10px',
            textDecoration: 'none',
            color: 'green',
            fontWeight: 'bold',
          }}
        >
          About
        </Link>
        <span>|</span>
        <Link
          to="/contact"
          style={{
            margin: '0 10px',
            textDecoration: 'none',
            color: 'purple',
            fontWeight: 'bold',
          }}
        >
          Contact
        </Link>
      </nav>

      <nav>
        <Link to="/">Home</Link> |{" "}
        <Link to="/about">About</Link> |{" "}
        <Link to="/contact">Contact</Link>
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}
export default Front;