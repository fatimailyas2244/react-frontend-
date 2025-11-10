import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './homepage';
import Contact from './contactus';
import About from './aboutus';
// function Home() {
//   return <h1 style={{ textAlign: 'center' }}>Home Page</h1>;
// }

// function About() {
//   return <h1 style={{ textAlign: 'center' }}>About Us Page</h1>;
// }

// function Contact() {
//   return <h1 style={{ textAlign: 'center' }}>Contact Us Page</h1>;
// }

function Old() {
  const navContainerStyle = {
    marginBottom: '20px',
    textAlign: 'center',
    padding: '20px',
    backgroundColor: 'yellow',
    border: '2px solid #f72424ff', // 🔲 Border around the nav bar
    borderRadius: '10px',
    width: '60%',
    margin: '20px auto' // Center nav container horizontally
  };

  const linkStyle = {
    margin: '10px',
    padding: '10px 15px',
    textDecoration: 'none',
    color: 'blue',
    border: '1px solid lightgray', // 🔲 Border around each link
    borderRadius: '5px',
    display: 'inline-block'
  };

  return (
    <BrowserRouter>
      {/* Navigation */}
      <nav style={navContainerStyle}>
        <Link to="/" style={linkStyle}>Home</Link>
        <Link to="/about" style={linkStyle}>About Us</Link>
        <Link to="/contact" style={linkStyle}>Contact Us</Link>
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

export default Old;
