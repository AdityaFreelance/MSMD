import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube, MapPin, Phone, Mail } from 'lucide-react';
import '../styles/Footer.css';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col about">
            <h3>MSMD College</h3>
            <p>Empowering minds since 2009. We provide quality education with a focus on holistic development and academic excellence.</p>
            <div className="social-links">
              <a href="#"><Facebook size={20} /></a>
              <a href="#"><Twitter size={20} /></a>
              <a href="#"><Instagram size={20} /></a>
              <a href="#"><Youtube size={20} /></a>
            </div>
          </div>
          
          <div className="footer-col links">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/academics">Academics</Link></li>
              <li><Link to="/admissions">Admissions</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          
          <div className="footer-col contact">
            <h4>Get In Touch</h4>
            <ul>
              <li>
                <MapPin size={18} className="icon" />
                <span>Kushmaha, Mathiya Urf Akataha, Kushinagar, UP - 274306</span>
              </li>
              <li>
                <Phone size={18} className="icon" />
                <span>+91 99365 91402</span>
              </li>
              <li>
                <Mail size={18} className="icon" />
                <span>info@msmdcollege.in</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} MSMD Intermediate College. All rights reserved.</p>
          <p>Designed with ❤️ for Excellence</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
