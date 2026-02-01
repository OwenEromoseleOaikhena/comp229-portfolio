import React from 'react';
import profile from '../assets/profile.jpg';

function About() {
  const container = {
    padding: '50px 20px',
    maxWidth: '900px',
    margin: 'auto'
  };

  const content = {
    display: 'flex',
    gap: '40px',
    alignItems: 'center',
    flexWrap: 'wrap'
  };

  const imgStyle = {
    width: '250px',
    borderRadius: '10px'
  };

  const textStyle = {
    flex: 1
  };

  return (
    <div style={container}>
      <h1>About Me</h1>

      <div style={content}>
        {/* PROFILE IMAGE */}
        <img
          src={profile}
          alt="Owen Oaikhena"
          style={imgStyle}
        />

        {/* ABOUT TEXT */}
        <div style={textStyle}>
          <h2>Owen Oaikhena</h2>
          <p>
            I am a Bachelor of Applied Science student in Artificial Intelligence
            and Software Engineering with a strong interest in web development,
            AI systems, and modern software solutions. I enjoy building clean,
            functional applications and continuously improving my technical skills.
          </p>

          {/* RESUME LINK */}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            View My Resume (PDF)
          </a>
        </div>
      </div>
    </div>
  );
}

export default About;
