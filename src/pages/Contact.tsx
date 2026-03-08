import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react';
import '../styles/Contact.css';

const Contact: React.FC = () => {
  return (
    <div className="contact-page">
      <section className="page-header contact-hero">
        <div className="container">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-white"
          >
            Get In Touch
          </motion.h1>
          <p className="breadcrumb">Home / Contact Us</p>
        </div>
      </section>

      <section className="contact-info-section section bg-white">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Details */}
            <div className="contact-details">
              <span className="section-subtitle">Contact Information</span>
              <h2>We'd Love to Hear From You</h2>
              <p>Have questions about admissions, academics, or our campus? Our team is here to help you.</p>
              
              <div className="info-cards">
                <div className="info-card">
                  <MapPin className="info-icon" />
                  <div>
                    <h4>School Address</h4>
                    <p>Kushmaha, Mathiya Urf Akataha, Kushinagar, Uttar Pradesh - 274306</p>
                  </div>
                </div>
                
                <div className="info-card">
                  <Phone className="info-icon" />
                  <div>
                    <h4>Phone Number</h4>
                    <p>+91 99365 91402</p>
                    <p>+91 94504 55180</p>
                  </div>
                </div>
                
                <div className="info-card">
                  <Mail className="info-icon" />
                  <div>
                    <h4>Email Address</h4>
                    <p>info@msmdcollege.in</p>
                    <p>satishpandey52@gmail.com</p>
                  </div>
                </div>
                
                <div className="info-card">
                  <Clock className="info-icon" />
                  <div>
                    <h4>Office Hours</h4>
                    <p>Mon - Sat: 8:00 AM - 3:00 PM</p>
                    <p>Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form-container shadow">
              <form className="contact-form">
                <div className="form-group">
                  <label>Full Name</label>
                  <input type="text" placeholder="Enter your name" required />
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input type="email" placeholder="Enter your email" required />
                </div>
                <div className="form-group">
                  <label>Phone Number</label>
                  <input type="tel" placeholder="Enter your mobile number" required />
                </div>
                <div className="form-group">
                  <label>Subject</label>
                  <select>
                    <option>Admission Enquiry</option>
                    <option>General Information</option>
                    <option>Staff Recruitment</option>
                    <option>Others</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Message</label>
                  <textarea rows={5} placeholder="How can we help you?"></textarea>
                </div>
                <button type="submit" className="btn btn-primary w-100">
                  Send Message <Send size={18} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="map-section">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3558.123456789!2d83.9123456!3d26.9123456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3993f123456789ab%3A0x1234567890abcdef!2sMSMD%20Inter%20College!5e0!3m2!1sen!2sin!4v1234567890123" 
          width="100%" 
          height="500" 
          style={{ border: 0 }} 
          allowFullScreen 
          loading="lazy" 
          title="MSMD College Map"
        ></iframe>
      </section>
    </div>
  );
};

export default Contact;
