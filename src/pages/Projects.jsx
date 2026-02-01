import React from 'react';
import project1 from '../assets/projects/ai_model.png';
import project2 from '../assets/projects/fullstack_app.png';
import project3 from '../assets/projects/react_website.png';

function Projects() {
  const container = {
    padding: '50px 20px',
    textAlign: 'center',
    maxWidth: '1000px',
    margin: 'auto',
    fontFamily: "'Lamarik Rowen', sans-serif",
    color: '#111'
  };

  const grid = {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)', // 2 columns
    gap: '30px',
    marginTop: '30px',
    justifyContent: 'center'
  };

  const card = {
    padding: '20px',
    borderRadius: '12px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
    textAlign: 'left',
    backgroundColor: '#0b0b0b', // Black background
    color: '#FFD700' // Gold text
  };

  const imgStyle = {
    width: '100%',
    height: '200px',
    objectFit: 'cover',
    borderRadius: '10px',
    marginBottom: '15px'
  };

  const titleStyle = {
    fontSize: '20px',
    fontWeight: 'bold',
    marginBottom: '8px',
    color: '#FFD700' // Gold title
  };

  const descStyle = {
    fontSize: '15px',
    lineHeight: '1.6',
    color: '#fff' // White text for contrast
  };

  return (
    <div style={container}>
      <h1>My Projects</h1>
      <p>Here are a few projects I’ve worked on using modern web and AI technologies:</p>

      <div style={grid}>
        {/* PROJECT 1 */}
        <div style={card}>
          <img src={project1} alt="AI Model" style={imgStyle}/>
          <h3 style={titleStyle}>AI Assistant App</h3>
          <p style={descStyle}>
            A conversational AI web application built with React and JavaScript.
            Focused on intelligent responses and clean UI.
          </p>
        </div>

        {/* PROJECT 2 */}
        <div style={card}>
          <img src={project2} alt="Fullstack App" style={imgStyle}/>
          <h3 style={titleStyle}>Fullstack Web App</h3>
          <p style={descStyle}>
            A full-stack web application with Node.js and MongoDB,
            focusing on backend APIs and database integration.
          </p>
        </div>

        {/* PROJECT 3 */}
        <div style={card}>
          <img src={project3} alt="React Website" style={imgStyle}/>
          <h3 style={titleStyle}>Portfolio Website</h3>
          <p style={descStyle}>
            A responsive personal portfolio built with React Router,
            showcasing projects, services, and contact information.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Projects;
