import React from 'react';
import logo from './assets/developer girl.jpg'

const CV = () => {
  const personalInfo = {
    name: 'Fatima Ilyas',
    title: 'Frontend Developer',
    email: 'fatima.ilyas@example.com',
    phone: '+1 234 567 890',
    address: '123 Main Street, City, Country',
    linkedIn: 'linkedin.com/in/fatimailyas',
    github: 'github.com/fatimailyas',
    profileImage: 'https://via.placeholder.com/150' // You can replace this with your actual image URL
  };

  const education = [
    {
      school: 'University of Government College',
      degree: 'B.Sc. Computer Science',
      year: '2016 - 2020',
    }
  ];

  const experience = [
    {
      company: 'Tech Company',
      role: 'Frontend Developer',
      period: '2020 - Present',
      description: 'Developing and maintaining web applications using React.js and Redux.',
    }
  ];

  const skills = ['React.js', 'JavaScript', 'CSS', 'HTML', 'Git', 'REST APIs'];

  const green = '#1750caff';

  return (
    <div style={{
      maxWidth: '800px',
      margin: '40px auto',
      fontFamily: 'Arial, sans-serif',
      padding: '30px',
      backgroundColor: '#27cfd4ff',
      border: `2px solid ${green}`,
      borderRadius: '10px',
      boxShadow: '0 0 10px rgba(0, 0, 0, 0.1)',
      color: '#333',
    }}>
      {/* Profile Section */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        borderBottom: `2px solid ${green}`,
        paddingBottom: '20px',
        marginBottom: '20px'
      }}>
        <img
          src={logo}
          alt="Profile"
          style={{
            width: '120px',
            height: '120px',
            borderRadius: '50%',
            objectFit: 'cover',
            marginRight: '20px',
            border: `3px solid ${green}`
          }}
        />
        <div>
          <h1 style={{ margin: '0', color: green }}>{personalInfo.name}</h1>
          <h2 style={{ margin: '5px 0 10px', color: '#555' }}>{personalInfo.title}</h2>
          <p><strong>Email:</strong> <a href={`mailto:${personalInfo.email}`} style={{ color: green }}>{personalInfo.email}</a></p>
          <p><strong>Phone:</strong> {personalInfo.phone}</p>
          <p><strong>Address:</strong> {personalInfo.address}</p>
          <p>
            <strong>LinkedIn:</strong> <a href={`https://${personalInfo.linkedIn}`} target="_blank" rel="noopener noreferrer" style={{ color: green }}>{personalInfo.linkedIn}</a> |
            <strong> GitHub:</strong> <a href={`https://${personalInfo.github}`} target="_blank" rel="noopener noreferrer" style={{ color: green }}>{personalInfo.github}</a>
          </p>
        </div>
      </div>

      {/* Education */}
      <section style={{ marginBottom: '20px' }}>
        <h3 style={{ color: green, borderBottom: '1px solid #ccc', paddingBottom: '5px' }}>🎓 Education</h3>
        {education.map((edu, index) => (
          <div key={index} style={{ marginTop: '10px' }}>
            <strong>{edu.school}</strong> — {edu.degree} <span style={{ color: '#777' }}>({edu.year})</span>
          </div>
        ))}
      </section>

      {/* Experience */}
      <section style={{ marginBottom: '20px' }}>
        <h3 style={{ color: green, borderBottom: '1px solid #ccc', paddingBottom: '5px' }}>💼 Experience</h3>
        {experience.map((job, index) => (
          <div key={index} style={{ marginTop: '10px' }}>
            <strong>{job.role}</strong> at <em>{job.company}</em> <span style={{ color: '#777' }}>({job.period})</span>
            <p>{job.description}</p>
          </div>
        ))}
      </section>

      {/* Skills */}
      <section>
        <h3 style={{ color: green, borderBottom: '1px solid #ccc', paddingBottom: '5px' }}>🛠️ Skills</h3>
        <ul style={{ paddingLeft: '20px' }}>
          {skills.map((skill, index) => (
            <li key={index} style={{ marginBottom: '5px' }}>{skill}</li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default CV;

