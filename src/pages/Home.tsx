import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Users, Trophy, GraduationCap, ChevronRight, Activity, FlaskConical, Library, Quote, Bell } from 'lucide-react';
import '../styles/Home.css';

const Home: React.FC = () => {
  const features = [
    { icon: <FlaskConical size={32} />, title: "Modern Labs", desc: "Fully equipped Physics, Chemistry, and Biology laboratories for practical excellence." },
    { icon: <Library size={32} />, title: "Digital Library", desc: "A vast collection of books and digital resources to foster a culture of reading." },
    { icon: <Activity size={32} />, title: "Sports & Fitness", desc: "Encouraging physical health through Kabaddi, Athletics, and specialized training." },
    { icon: <GraduationCap size={32} />, title: "Expert Faculty", desc: "Highly qualified teachers dedicated to nurturing the next generation of leaders." },
  ];

  const testimonials = [
    { text: "The discipline and academic rigor at MSMD have transformed my child. The teachers are incredibly supportive.", author: "Rajesh Singh", role: "Parent of Class 10 Student" },
    { text: "Best school in Kushinagar district! The digital classrooms and science labs are top-notch.", author: "Sunita Devi", role: "Parent of Class 12 Student" },
    { text: "I am proud to be an alumnus of MSMD. The values I learned here are still guiding me in my career.", author: "Amit Patel", role: "Alumnus (Batch 2018)" }
  ];

  return (
    <div className="home">
      {/* Notice Marquee */}
      <div className="notice-bar">
        <div className="container notice-container">
          <Bell size={18} className="notice-icon" />
          <span className="notice-title">Latest Updates:</span>
          <div className="marquee">
            <p>🌟 Admissions open for session 2026-27. Limited seats available! | 🏆 Annual Sports Meet scheduled for next month. | 📚 Parent-Teacher Meeting on Saturday.</p>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content container">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="hero-text"
          >
            <span className="hero-badge">Excellence in Education</span>
            <h1>Shaping Bright Futures at <span>MSMD College</span></h1>
            <p>Empowering students through innovation, discipline, and academic excellence since 2009. Join us in our journey towards holistic education.</p>
            <div className="hero-btns">
              <button className="btn btn-secondary">Explore Programs</button>
              <button className="btn btn-outline">Admission Enquiry <ChevronRight size={18} /></button>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="hero-image"
          >
            <div className="image-wrapper">
               <img src="/images/image5.webp" alt="MSMD College Campus" />
               <div className="overlay-gradient"></div>
            </div>
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="experience-badge"
            >
              <span className="years">15+</span>
              <span className="exp-text">Years of Legacy</span>
            </motion.div>
          </motion.div>
        </div>
        <div className="hero-shape"></div>
      </section>

      {/* Stats Section */}
      <section className="stats container">
        <div className="stats-grid">
          {[
            { icon: <Users size={32} />, count: "600+", label: "Active Students" },
            { icon: <GraduationCap size={32} />, count: "20+", label: "Expert Teachers" },
            { icon: <Trophy size={32} />, count: "100%", label: "Board Results" },
            { icon: <BookOpen size={32} />, count: "16+", label: "Modern Classrooms" }
          ].map((stat, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="stat-card"
            >
              <div className="stat-icon">{stat.icon}</div>
              <div className="stat-info">
                <h3>{stat.count}</h3>
                <p>{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="features section">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Why MSMD?</span>
            <h2>Providing a world-class environment</h2>
            <p>We focus on the overall growth of your child, preparing them for the challenges of tomorrow.</p>
          </div>
          <div className="features-grid">
            {features.map((f, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ y: -10, boxShadow: "0 20px 40px rgba(0,0,0,0.08)" }}
                className="feature-card"
              >
                <div className="feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section Snippet */}
      <section className="about-snippet section bg-white">
        <div className="container about-grid">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="about-img"
          >
            <div className="img-stack">
              <img src="/images/image7.webp" alt="Students learning" className="main-img" />
              <img src="/images/image10.jpg" alt="Lab session" className="sub-img" />
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="about-content"
          >
            <span className="section-subtitle">Since 2009</span>
            <h2>Our Commitment to Holistic Growth</h2>
            <p>MSMD Intermediate College, located in the heart of Kushmaha, has been a pillar of education for over a decade. We believe that education is not just about books, but about building character, curiosity, and confidence.</p>
            <ul className="check-list">
              <li>UP Board Curriculum Excellence</li>
              <li>Technology Integrated Learning</li>
              <li>Strong Focus on Discipline & Values</li>
              <li>Safe and Secure Rural Campus</li>
            </ul>
            <button className="btn btn-primary">Read Our Story</button>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials section">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Testimonials</span>
            <h2>What Parents Say About Us</h2>
          </div>
          <div className="testimonials-grid">
            {testimonials.map((t, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="testimonial-card"
              >
                <Quote size={40} className="quote-icon" />
                <p>"{t.text}"</p>
                <div className="author-info">
                  <h4>{t.author}</h4>
                  <span>{t.role}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta section container">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="cta-box"
        >
          <h2>Admissions are Open for 2026-27</h2>
          <p>Secure your child's future today. Register for a campus visit or enquire online.</p>
          <div className="cta-btns">
            <button className="btn btn-secondary">Apply Online</button>
            <button className="btn btn-white-outline">Contact Us</button>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;
