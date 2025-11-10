import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
import img from './assets/Tecno-Camon-40-Pro-Emerald-Lake-Green-1.png';
import img2 from './infinix.jpg'

const navStyle = {
  display: "flex",
  justifyContent: "space-around",
  backgroundColor: "#1e3a8a", // deeper blue for nicer contrast
  padding: "12px 0",
  position: "sticky",
  top: 0,
  zIndex: 100,
};

const navLinkStyle = {
  color: "white",
  textDecoration: "none",
  fontWeight: "600",
  fontSize: "16px",
};

const activeNavLinkStyle = {
  textDecoration: "underline",
};

const containerStyle = {
  maxWidth: "480px",
  margin: "0 auto",
  padding: "20px",
  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  backgroundColor: "#eef2ff", // soft light purple background
  minHeight: "calc(100vh - 56px)", // full viewport height minus nav height
};

const cardStyle = {
  backgroundColor: "white",
  borderRadius: "16px",
  boxShadow: "0 10px 20px rgba(30,58,138,0.15)", // subtle blue shadow
  padding: "25px",
  marginBottom: "25px",
  transition: "transform 0.3s ease",
};

const imgStyle = {
  width: "100%",
  height: "auto",
  borderRadius: "14px",
  marginBottom: "15px",
  boxShadow: "0 6px 14px rgba(30,58,138,0.15)",
};

const headingStyle = {
  color: "#1e3a8a",
  marginBottom: "12px",
};

const textStyle = {
  color: "#2c3e50",
  fontSize: "16px",
  lineHeight: "1.6",
};

const smallTextStyle = {
  fontSize: "14px",
  color: "#555",
  marginTop: "4px",
};

function Navbar() {
  // Highlight active link
  const location = useLocation();

  const links = [
    { path: "/", name: "Home" },
    { path: "/services", name: "Services" },
    { path: "/about", name: "About Me" },
    { path: "/contact", name: "Contact" },
  ];

  return (
    <nav style={navStyle}>
      {links.map(({ path, name }, idx) => {
        const isActive = location.pathname === path;
        return (
          <Link
            key={idx}
            to={path}
            style={{
              ...navLinkStyle,
              ...(isActive ? activeNavLinkStyle : {}),
            }}
          >
            {name}
          </Link>
        );
      })}
    </nav>
  );
}

function Home() {
  return (
    <div style={containerStyle}>
      <h1 style={{ ...headingStyle, fontSize: "28px" }}>Welcome to Pak Mobiles</h1>
      <p style={{ ...textStyle, fontWeight: "500" }}>
        Explore the latest and greatest mobile phones available in Pakistan.
        Find your perfect smartphone today.
        
      </p>

      <div style={{ ...cardStyle, cursor: "default" }}>
        <img
          src={img}
          alt="Tecno Mobile"
          style={imgStyle}
        />
        <h2 style={headingStyle}>Tecno Mobile</h2>
        <p style={textStyle}>
          Affordable and feature-rich smartphones tailored for Pakistani users.
          
        </p>
      </div>

      <div style={{ ...cardStyle, cursor: "default" }}>
        <img
          src={img2}
          alt="Infinix Mobile"
          style={imgStyle}
        />
        <h2 style={headingStyle}>Infinix</h2>
        <p style={textStyle}>
          Stylish design and powerful performance at unbeatable prices.
        </p>
      </div>
    </div>
  );
}

function Services() {
  const servicesData = [
    {
      title: "Mobile Sales",
      description: "Wide range of mobile phones available with competitive pricing.",
      img: "https://cdn-icons-png.flaticon.com/512/2748/2748558.png",
      alt: "Mobile sales icon",
    },
    {
      title: "Repair Services",
      description: "Fast and reliable phone repair and servicing across Pakistan.",
      img: "https://cdn-icons-png.flaticon.com/512/2748/2748615.png",
      alt: "Repair icon",
    },
    {
      title: "Accessories",
      description: "Original and compatible mobile accessories to enhance your experience.",
      img: "https://cdn-icons-png.flaticon.com/512/3648/3648305.png",
      alt: "Accessories icon",
    },
    {
      title: "Warranty Support",
      description: "Hassle-free warranty and after-sales support for your devices.",
      img: "https://cdn-icons-png.flaticon.com/512/565/565547.png",
      alt: "Warranty icon",
    },
  ];

  return (
    <div style={containerStyle}>
      <h1 style={headingStyle}>Our Services</h1>
      {servicesData.map(({ title, description, img, alt }, idx) => (
        <div key={idx} style={cardStyle}>
          <img src={img} alt={alt} style={{ width: "80px", marginBottom: "15px" }} />
          <h2 style={headingStyle}>{title}</h2>
          <p style={textStyle}>{description}</p>
        </div>
      ))}
    </div>
  );
}

function About() {
  return (
    <div style={containerStyle}>
      <h1 style={headingStyle}>About Me</h1>
      <div style={cardStyle}>
        <img
          src="https://avatars.githubusercontent.com/u/583231?v=4" // example profile image, replace if you want
          alt="Profile"
          style={{ ...imgStyle, maxWidth: "200px", margin: "0 auto 20px auto", display: "block" }}
        />
        <p style={textStyle}>
          Hello! I’m the creator of Pak Mobiles — passionate about connecting people with the best mobile
          technology Pakistan has to offer. With years of experience in mobile sales and servicing,
          I strive to provide quality products and excellent support to every customer.
        </p>
        <p style={textStyle}>
          Whether you’re looking for a new smartphone or reliable after-sales services, Pak Mobiles is
          your trusted partner.
        </p>
      </div>
    </div>
  );
}

function Contact() {
  const [contacts, setContacts] = useState([]);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const formStyle = {
    display: "flex",
    flexDirection: "column",
    gap: "14px",
    maxWidth: "100%",
  };

  const inputStyle = {
    padding: "12px",
    borderRadius: "10px",
    border: "1.5px solid #a5b4fc",
    fontSize: "15px",
    outlineColor: "#6366f1",
  };

  const textareaStyle = {
    ...inputStyle,
    minHeight: "100px",
    resize: "vertical",
  };

  const buttonStyle = {
    backgroundColor: "#1e3a8a",
    color: "white",
    padding: "14px",
    border: "none",
    borderRadius: "12px",
    fontSize: "17px",
    fontWeight: "700",
    cursor: "pointer",
    marginTop: "10px",
    transition: "background-color 0.3s ease",
  };

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setContacts((prev) => [...prev, formData]);
    setFormData({ name: "", email: "", message: "" });
    alert("Thanks for contacting us!");
  };

  return (
    <div style={containerStyle}>
      <h1 style={headingStyle}>Contact Us</h1>
      <form style={formStyle} onSubmit={handleSubmit}>
        <input
          style={inputStyle}
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          style={inputStyle}
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <textarea
          style={textareaStyle}
          name="message"
          placeholder="Your Message"
          value={formData.message}
          onChange={handleChange}
          required
        />
        <button
          type="submit"
          style={buttonStyle}
          onMouseEnter={(e) => (e.target.style.backgroundColor = "#4f46e5")}
          onMouseLeave={(e) => (e.target.style.backgroundColor = "#1e3a8a")}
        >
          Send Message
        </button>
      </form>

      {/* Contact history */}
      {contacts.length > 0 && (
        <div style={{ marginTop: "30px" }}>
          <h2 style={headingStyle}>Contact History</h2>
          {contacts.map(({ name, email, message }, idx) => (
            <div key={idx} style={{ ...cardStyle, padding: "15px", backgroundColor: "#e0e7ff" }}>
              <strong>Name:</strong> {name} <br />
              <strong>Email:</strong> {email} <br />
              <strong>Message:</strong> <p style={{ marginTop: "6px" }}>{message}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}
