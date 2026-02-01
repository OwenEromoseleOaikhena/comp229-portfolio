import React from 'react';
import logo from '../assets/logo.png';

function Home() {
  const container = {
    padding: '80px 20px',
    textAlign: 'center',
    maxWidth: '900px',
    margin: 'auto'
  };

  const logoStyle = {
    width: '250px',
    marginBottom: '30px'
  };

  const nameStyle = {
    fontSize: '22px',
    fontWeight: 'bold',
    marginBottom: '10px'
  };

  const titleStyle = {
    fontSize: '36px',
    marginBottom: '20px'
  };

  const textStyle = {
    fontSize: '16px',
    lineHeight: '1.6',
    marginBottom: '20px'
  };

  const buttonStyle = {
    display: 'inline-block',
    padding: '12px 24px',
    backgroundColor: '#000',
    color: '#fff',
    textDecoration: 'none',
    borderRadius: '5px',
    marginTop: '20px'
  };

  return (
    <div style={container}>
      {/* Logo */}
      <img src={logo} alt="Aekhiona Logo" style={logoStyle} />

      {/* Name / Brand */}
      <div style={nameStyle}>OEO</div>
      <div style={nameStyle}>Owen Eromosele Oaikhena</div>

      {/* Welcome */}
      <h1 style={titleStyle}>Welcome to My Portfolio</h1>

      {/* Intro */}
      <p style={textStyle}>
        Hello! My name is <strong>Owen Oaikhena</strong>, and I am a
        <strong> Software Engineering and Artificial Intelligence student</strong>
        with a strong interest in building modern, efficient, and intelligent
        digital solutions. This portfolio highlights my technical skills,
        selected projects, and the services I offer.
      </p>

      <p style={textStyle}>
        I am passionate about using technology to solve real-world problems
        through thoughtful design, clean code, and continuous learning. My work
        focuses on creating reliable, user-friendly web applications and
        exploring intelligent systems that improve how people interact with
        technology.
      </p>

      <p style={textStyle}>
        My mission is to design and build scalable software solutions that
        combine innovation, functionality, and impact, while continuously
        developing my skills as a future software engineer.
      </p>

      {/* CTA */}
      <a href="/about" style={buttonStyle}>
        Learn More About Me
      </a>
    </div>
  );
}

export default Home;
