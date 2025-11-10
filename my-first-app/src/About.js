import React from "react";

export default function About() {
  return (
    <section
      id="about"
      style={{
        maxWidth: "900px",
        margin: "2rem auto 3rem",
        padding: "2rem 1rem",
        backgroundColor: "#81d9f1ff",
        borderRadius: "10px",
        boxShadow: "0 0 10px rgba(0, 0, 0, 0.47)",
        lineHeight: 1.6,
      }}
    >
      <h2 style={{ marginBottom: "1rem", borderBottom: "3px solid #2a5a81ff", paddingBottom: "0.5rem" }}>
        About Me
      </h2>
      <p style={{ fontSize: "1.1rem", color: "#333" }}>
        Hi! I'm fatima <strong>FATIMA ILYAS</strong>, a passionate web developer with expertise in building modern, responsive, and user-friendly web applications using React, JavaScript, and CSS. I enjoy transforming ideas into seamless digital experiences.
      </p>
      <p style={{ fontSize: "1.1rem", color: "#333", marginTop: "1rem" }}>
        When I'm not coding, I love exploring new technologies, contributing to open source projects, and continually improving my skills to deliver the best solutions for clients and users.
      </p>
    </section>
  );
}