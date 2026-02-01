import React from 'react';

function Services() {
  const container = {
    padding: '80px 20px',
    textAlign: 'center',
    fontFamily: "'Lamarik Rowen', sans-serif",
    color: '#333',
    backgroundColor: '#fefcf5',
    minHeight: '100vh'
  };

  const grid = {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '30px',
    marginTop: '40px'
  };

  const card = {
    width: '250px',
    padding: '30px 20px',
    borderRadius: '15px',
    backgroundColor: '#ffffff',
    boxShadow: '0 10px 25px rgba(0,0,0,0.08)',
    textAlign: 'center',
    transition: '0.3s',
    cursor: 'default'
  };

  const cardHover = {
    transform: 'translateY(-8px)',
    boxShadow: '0 15px 30px rgba(0,0,0,0.12)'
  };

  const iconStyle = {
    fontSize: '40px',
    marginBottom: '20px',
    color: '#bfa06f' // muted luxury gold
  };

  const titleStyle = {
    fontSize: '22px',
    fontWeight: '600',
    marginBottom: '10px'
  };

  const descStyle = {
    fontSize: '16px',
    lineHeight: '1.6',
    color: '#555'
  };

  return (
    <div style={container}>
      <h1 style={{ fontSize: '36px' }}>My Services</h1>
      <p style={{ fontSize: '18px', color: '#555' }}>
        I provide a range of services in web development and AI projects:
      </p>

      <div style={grid}>
        {/* Service 1 */}
        <div style={card} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-8px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
          <div style={iconStyle}>💻</div>
          <h3 style={titleStyle}>Web Development</h3>
          <p style={descStyle}>
            Building responsive, modern, and clean websites using React, JavaScript, and full-stack technologies.
          </p>
        </div>

        {/* Service 2 */}
        <div style={card} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-8px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
          <div style={iconStyle}>🤖</div>
          <h3 style={titleStyle}>AI & Machine Learning</h3>
          <p style={descStyle}>
            Designing intelligent AI solutions and machine learning models to solve real-world problems.
          </p>
        </div>

        {/* Service 3 */}
        <div style={card} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-8px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
          <div style={iconStyle}>📱</div>
          <h3 style={titleStyle}>Mobile & Web Apps</h3>
          <p style={descStyle}>
            Developing cross-platform applications with seamless user experience and clean interfaces.
          </p>
        </div>

        {/* Service 4 */}
        <div style={card} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-8px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
          <div style={iconStyle}>🎨</div>
          <h3 style={titleStyle}>UI/UX Design</h3>
          <p style={descStyle}>
            Crafting beautiful, intuitive, and functional designs for web and mobile applications.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Services;
