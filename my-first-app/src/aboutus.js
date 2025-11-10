import React from 'react';

const About = () => {
  return (
    <div className="about-container">
      <h1>About ShopEasy</h1>
      <p>
        Welcome to ShopEasy, your number one source for all things fashion and lifestyle.
        We're dedicated to giving you the very best products, with a focus on quality,
        customer service, and uniqueness.
      </p>

      <h2>Our Mission</h2>
      <p>
        Our mission is to provide an enjoyable and easy shopping experience while
        offering the best products at affordable prices.
      </p>

      <h2>Our Team</h2>
      <p>
        We are a passionate team of fashion enthusiasts and tech lovers committed to
        bringing you the latest trends and timeless classics.
      </p>

      <h2>Contact Us</h2>
      <p>
        Have questions? Feel free to reach out to our support team anytime!
      </p>

      <style>{`
        .about-container {
          max-width: 700px;
          margin: 40px auto;
          padding: 20px;
          font-family: Arial, sans-serif;
          line-height: 1.6;
        }
        h1, h2 {
          color: #333;
          margin-bottom: 15px;
        }
        p {
          margin-bottom: 20px;
          font-size: 18px;
          color: #555;
        }
      `}</style>
    </div>
  );
};

export default About;
