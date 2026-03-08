import React from 'react';
import { motion } from 'framer-motion';
import { Target, Heart, Eye, Award } from 'lucide-react';
import '../styles/About.css';

const About: React.FC = () => {
  return (
    <div className="about-page">
      {/* Page Header */}
      <section className="page-header about-hero">
        <div className="container">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-white"
          >
            About MSMD College
          </motion.h1>
          <p className="breadcrumb">Home / About Us</p>
        </div>
      </section>

      {/* Introduction */}
      <section className="about-intro section bg-white">
        <div className="container intro-grid">
          <div className="intro-text">
            <span className="section-subtitle">Our Legacy</span>
            <h2>Founded with a Vision for Excellence</h2>
            <p>Established in 2009, <strong>M.S.M.D. Inter College (Mukhtiar Singh Memorial Degree/Inter College)</strong> was born from a deep-rooted commitment to provide world-class education in the rural heart of Kushinagar. For over 15 years, we have been more than just a school; we are a nurturing ground for future leaders, thinkers, and change-makers.</p>
            <p>We follow the curriculum prescribed by the Uttar Pradesh Madhyamik Shiksha Parishad (UP Board), ensuring a robust academic foundation while integrating modern teaching methodologies and digital tools.</p>
          </div>
          <div className="intro-image">
            <img src="/images/image7.webp" alt="School Campus" className="rounded-img shadow" />
            <div className="stat-floating shadow">
              <span className="number">15+</span>
              <span className="label">Years of Educational Service</span>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="vision-mission section">
        <div className="container">
          <div className="v-m-grid">
            <motion.div 
              whileHover={{ y: -10 }}
              className="v-m-card mission"
            >
              <div className="v-m-icon"><Target size={40} /></div>
              <h3>Our Mission</h3>
              <p>To provide accessible, high-quality education that empowers students with knowledge, skills, and values to excel in a globalized world while staying rooted in our cultural heritage.</p>
            </motion.div>
            
            <motion.div 
              whileHover={{ y: -10 }}
              className="v-m-card vision"
            >
              <div className="v-m-icon"><Eye size={40} /></div>
              <h3>Our Vision</h3>
              <p>To be a premier educational institution known for academic excellence, holistic development, and producing citizens who contribute positively to society and the nation.</p>
            </motion.div>
            
            <motion.div 
              whileHover={{ y: -10 }}
              className="v-m-card values"
            >
              <div className="v-m-icon"><Heart size={40} /></div>
              <h3>Our Values</h3>
              <p>Discipline, Integrity, Curiosity, and Compassion form the four pillars of MSMD College. we believe in nurturing the heart along with the mind.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Principal's Message */}
      <section className="principal-message section bg-white">
        <div className="container p-message-grid">
          <div className="p-image">
            <img src="/images/image10.jpg" alt="Principal" className="p-img shadow" />
          </div>
          <div className="p-text">
            <span className="section-subtitle">From the Principal's Desk</span>
            <h2>Leading with Purpose</h2>
            <p>"Education is the most powerful weapon which you can use to change the world. At MSMD, we don't just teach subjects; we inspire dreams. Our dedicated faculty and state-of-the-art facilities ensure that every child who walks through our gates is given the wings to fly."</p>
            <div className="p-signature">
              <h4>Satish Pandey</h4>
              <p>Principal, MSMD Intermediate College</p>
            </div>
          </div>
        </div>
      </section>

      {/* Accreditations */}
      <section className="accreditations section">
        <div className="container text-center">
          <div className="section-header">
            <h2>Our Recognitions</h2>
            <p>A testament to our unwavering commitment to quality education.</p>
          </div>
          <div className="recognition-grid">
            <div className="recognition-item">
              <Award size={40} className="r-icon" />
              <h4>UP Board Recognized</h4>
              <p>Affiliated with UP Madhyamik Shiksha Parishad</p>
            </div>
            <div className="recognition-item">
              <Award size={40} className="r-icon" />
              <h4>Digital India Award</h4>
              <p>Excellence in Rural Digital Integration</p>
            </div>
            <div className="recognition-item">
              <Award size={40} className="r-icon" />
              <h4>Swachh Vidyalaya</h4>
              <p>Awarded for campus hygiene and sanitation</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
