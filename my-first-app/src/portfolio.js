import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Contact from "./Contact";
import About from "./About";
import Services from "./services";
import Home from "./home1";
import Home1 from "./home1";

function Navbar() {
  const navStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1rem 2rem",
    backgroundColor: "#222",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  };

  const linkStyle = {
    color: "white",
    textDecoration: "none",
    marginLeft: "1.5rem",
    fontWeight: "600",
    cursor: "pointer",
  };

  return (
    <nav style={navStyle}>
      <div style={{ color: "white", fontWeight: "700", fontSize: "1.2rem" }}>
        YourName
      </div>
      <div>
        <Link to="/" style={linkStyle}>
          Home
        </Link>
        <Link to="/about" style={linkStyle}>
          About
        </Link>
        <Link to="/services" style={linkStyle}>
          Services
        </Link>
        <Link to="/contact" style={linkStyle}>
          Contact
        </Link>
      </div>
    </nav>
  );
}

export default function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <section
              id="home"
              style={{
                height: "100vh",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                background: "linear-gradient(135deg, #61dafb, #21a1f1)",
                color: "white",
                textAlign: "center",
                padding: "0 1rem",
              }}
            >
              <h1 style={{ fontSize: "3rem", marginBottom: "0.5rem" }}>
                Hi, I'm Your Name
              </h1>
              <p
                style={{
                  fontSize: "1.5rem",
                  maxWidth: "600px",
                  marginBottom: "1.5rem",
                }}
              >
                I'm a passionate web developer specializing in React and
                JavaScript. I build clean and responsive web applications.
              </p>
              <a
                href="#projects"
                style={{
                  padding: "0.75rem 2rem",
                  backgroundColor: "#fff",
                  color: "#21a1f1",
                  borderRadius: "30px",
                  fontWeight: "700",
                  textDecoration: "none",
                  fontSize: "1.2rem",
                  boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
                  transition: "background-color 0.3s",
                }}
                onMouseEnter={(e) => (e.target.style.backgroundColor = "#e0e0e0")}
                onMouseLeave={(e) => (e.target.style.backgroundColor = "#fff")}
              >
                See My Projects
              </a>
            </section>
          }
        />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/home" element={<Home1/>} />
      </Routes>
    </Router>
  );
}
