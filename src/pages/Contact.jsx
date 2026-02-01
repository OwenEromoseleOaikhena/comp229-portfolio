import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Contact() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    navigate('/');
  };

  const container = {
    padding: '80px 20px',
    textAlign: 'center',
    fontFamily: "'Lamarik Rowen', sans-serif",
    color: '#333',
    backgroundColor: '#fefcf5', // luxury light cream background
    minHeight: '100vh'
  };

  const formStyle = {
    maxWidth: '500px',
    margin: '40px auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    backgroundColor: '#ffffff', // clean white form
    padding: '40px',
    borderRadius: '15px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.08)'
  };

  const inputStyle = {
    padding: '14px 18px',
    borderRadius: '8px',
    border: '1px solid #d4c6a0', // subtle goldish border
    fontSize: '16px',
    outline: 'none',
    backgroundColor: '#fcf9f0'
  };

  const textareaStyle = {
    ...inputStyle,
    minHeight: '120px',
    resize: 'vertical'
  };

  const buttonStyle = {
    padding: '15px',
    borderRadius: '12px',
    border: 'none',
    backgroundColor: '#bfa06f', // muted luxury gold
    color: '#fff',
    fontWeight: '600',
    fontSize: '16px',
    cursor: 'pointer',
    transition: '0.3s'
  };

  const buttonHover = {
    backgroundColor: '#d4b77b'
  };

  return (
    <div style={container}>
      <h1 style={{ fontSize: '36px', marginBottom: '10px' }}>Contact Me</h1>
      <p style={{ fontSize: '18px', color: '#555' }}>
        Email: <a href="mailto:owenlaw004@gmail.com" style={{ color: '#bfa06f', textDecoration: 'underline' }}>owenlaw004@gmail.com</a>
      </p>

      <form onSubmit={handleSubmit} style={formStyle}>
        <input
          style={inputStyle}
          placeholder="First Name"
          name="firstName"
          value={formData.firstName}
          onChange={handleChange}
          required
        />
        <input
          style={inputStyle}
          placeholder="Last Name"
          name="lastName"
          value={formData.lastName}
          onChange={handleChange}
          required
        />
        <input
          style={inputStyle}
          placeholder="Phone Number"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
        />
        <input
          style={inputStyle}
          placeholder="Email Address"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <textarea
          style={textareaStyle}
          placeholder="Message"
          name="message"
          value={formData.message}
          onChange={handleChange}
        />
        <button
          type="submit"
          style={buttonStyle}
          onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#d4b77b'}
          onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#bfa06f'}
        >
          Send Message
        </button>
      </form>
    </div>
  );
}

export default Contact;
