import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // You can add form validation or send data to server here
    setSubmitted(true);
  };

  return (
    <div className="contact-container">
      <h1>Contact Us</h1>
      {!submitted ? (
        <form onSubmit={handleSubmit} className="contact-form">
          <label>
            Name:
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Your full name"
            />
          </label>
          <label>
            Email:
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="you@example.com"
            />
          </label>
          <label>
            Message:
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              placeholder="Write your message here..."
            />
          </label>
          <button type="submit">Send Message</button>
        </form>
      ) : (
        <p className="thank-you">Thank you for contacting us, {formData.name}! We will get back to you soon.</p>
      )}

      <style>{`
        .contact-container {
          max-width: 500px;
          margin: 40px auto;
          padding: 20px;
          border: 1px solid #ddd;
          border-radius: 8px;
          font-family: Arial, sans-serif;
        }
        h1 {
          text-align: center;
          margin-bottom: 20px;
        }
        .contact-form label {
          display: block;
          margin-bottom: 15px;
          font-weight: bold;
        }
        .contact-form input,
        .contact-form textarea {
          width: 100%;
          padding: 8px;
          margin-top: 5px;
          border-radius: 4px;
          border: 1px solid #ccc;
          resize: vertical;
          font-size: 16px;
        }
        .contact-form textarea {
          height: 100px;
        }
        button {
          background-color: #333;
          color: white;
          padding: 10px 20px;
          border: none;
          border-radius: 4px;
          cursor: pointer;
          font-size: 16px;
          width: 100%;
          transition: background-color 0.3s;
        }
        button:hover {
          background-color: #f0a500;
        }
        .thank-you {
          text-align: center;
          font-size: 18px;
          color: green;
        }
      `}</style>
    </div>
  );
};

export default Contact;
