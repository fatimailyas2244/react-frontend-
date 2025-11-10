import React, { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Here you could add real form submission logic (e.g., API call)
    // For demo: just show success message and reset form
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section
      id="contact"
      style={{
        maxWidth: "900px",
        margin: "2rem auto 3rem",
        padding: "2rem 1rem",
        backgroundColor: "#add7ddff",
        borderRadius: "8px",
        boxShadow: "0 0 10px rgba(0,0,0,0.1)",
      }}
    >
      <h2 style={{ marginBottom: "1rem", borderBottom: "3px solid #5a79cfff", paddingBottom: "0.5rem" }}>
        Contact Me
      </h2>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column" }}>
        <label htmlFor="name" style={{ marginBottom: "0.5rem", fontWeight: "600" }}>
          Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          style={{
            padding: "0.7rem",
            marginBottom: "1rem",
            borderRadius: "5px",
            border: "1px solid #ccccccff",
            fontSize: "1rem",
          }}
        />

        <label htmlFor="email" style={{ marginBottom: "0.5rem", fontWeight: "600" }}>
          Email
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          style={{
            padding: "0.7rem",
            marginBottom: "1rem",
            borderRadius: "5px",
            border: "1px solid #ccc",
            fontSize: "1rem",
          }}
        />

        <label htmlFor="message" style={{ marginBottom: "0.5rem", fontWeight: "600" }}>
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows="5"
          required
          placeholder="Your Message"
          value={formData.message}
          onChange={handleChange}
          style={{
            padding: "0.7rem",
            marginBottom: "1rem",
            borderRadius: "5px",
            border: "1px solid #ccc",
            fontSize: "1rem",
            resize: "vertical",
          }}
        />

        <button
          type="submit"
          style={{
            width: "150px",
            padding: "0.7rem",
            backgroundColor: "#4f92ddff",
            border: "none",
            color: "white",
            fontWeight: "700",
            borderRadius: "5px",
            cursor: "pointer",
            transition: "background-color 0.3s",
          }}
          onMouseEnter={(e) => (e.target.style.backgroundColor = "#7da2bbff")}
          onMouseLeave={(e) => (e.target.style.backgroundColor = "#588b9cff")}
        >
          Send
        </button>
      </form>
      {submitted && (
        <p style={{ color: "green", marginTop: "10px" }}>
          Thank you for reaching out! I'll get back to you soon.
        </p>
      )}
    </section>
  );
}
