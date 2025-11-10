import React from "react";
import img1 from './i phone.jpg';
import img2 from './mobile front.jpg';
import img3 from './infinix.jpg';

const servicesList = [
  {

    id: 1,
    title: "Smartphone on white background stock illustration",
    description:
      "Smartphone. Mobile phone template. Realistic vector illustration can be re-edit and used in any size. Front and back view detailed drawin",
       img: img1,
    },
  {
    id: 2,
    title: "IPhone 13 Pro stock photo",
    description:
      "New York, USA - December 21, 2021: Front and Rear view of white Apple iPhone 13 Pro smartphone isolated on white background.",
      img: img2,
  },
  {
    id: 3,
    title: "Home / Mobile Phones / INFINIX Mobile Phones / Infinix Hot 50i (Titanium Grey 128GB + 6GB)",
    description:
      " Infinix Hot 50i (Titanium Grey 128GB + 6GB) Basic Details6GB RAM phon.",
      img: img3,
  },
  // Add more services here if needed
];

export default function Services() {
  return (
    <section
      id="services"
      style={{
        background: "#f9fafb",
        padding: "3rem 1rem",
        maxWidth: "900px",
        margin: "0 auto 3rem",
        borderRadius: "8px",
        boxShadow: "0 0 10px rgb(0 0 0 / 0.1)",
        
      }}
    >
      <h2 style={{ marginBottom: "1.5rem", borderBottom: "3px solid #61dafb", paddingBottom: "0.5rem" }}>
        Services
      </h2>
      <div style={{ display: "grid", gap: "1.5rem", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))" }}>
        {servicesList.map(({ id, title, description,img}) => (
          <div
            key={id}
            style={{
              background: "white",
              padding: "1.5rem",
              borderRadius: "8px",
              boxShadow: "0 2px 8px rgb(0 0 0 / 0.1)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
            }}
          >
            img && (
              <img
                src={img}
                alt={title}
                style={{ width: "80px", height: "80px", marginBottom: "1rem" }}
              />
            )
            <h3 style={{ marginBottom: "0.8rem", color: "#007acc" }}>{title}</h3>
            <p style={{ color: "#444" }}>{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
