import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Phone, Mail } from 'lucide-react';
import '../styles/Navbar.css';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="top-bar">
        <div className="container">
          <div className="contact-info">
            <span><Phone size={14} /> +91 99365 91402</span>
            <span><Mail size={14} /> info@msmdcollege.in</span>
          </div>
          <div className="top-links">
            <Link to="/admissions">Enquiry</Link>
            <Link to="/login">Parent Login</Link>
          </div>
        </div>
      </div>
      
      <nav className="navbar">
        <div className="container">
          <Link to="/" className="logo">
            <span className="logo-main">MSMD</span>
            <span className="logo-sub">INTERMEDIATE COLLEGE</span>
          </Link>

          <div className={`nav-links ${isOpen ? 'active' : ''}`}>
            <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
            <Link to="/about" onClick={() => setIsOpen(false)}>About</Link>
            <Link to="/academics" onClick={() => setIsOpen(false)}>Academics</Link>
            <Link to="/gallery" onClick={() => setIsOpen(false)}>Gallery</Link>
            <Link to="/contact" onClick={() => setIsOpen(false)}>Contact</Link>
            <Link to="/admissions" className="btn btn-secondary nav-cta" onClick={() => setIsOpen(false)}>Apply Now</Link>
          </div>

          <button className="mobile-menu-btn" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
