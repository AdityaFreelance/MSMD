import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, FlaskConical, Laptop, Library, Music, Dumbbell } from 'lucide-react';
import '../styles/Academics.css';

const Academics: React.FC = () => {
  const departments = [
    { 
      title: "Science Lab", 
      icon: <FlaskConical size={30} />, 
      desc: "Advanced Physics, Chemistry, and Biology labs with safety protocols and expert supervision.",
      img: "/images/image4.webp"
    },
    { 
      title: "Digital Library", 
      icon: <Library size={30} />, 
      desc: "A quiet space with 5000+ books, journals, and high-speed internet for research.",
      img: "/images/image2.webp"
    },
    { 
      title: "Computer Center", 
      icon: <Laptop size={30} />, 
      desc: "Equipped with latest systems and software to provide essential digital literacy.",
      img: "/images/image3.webp"
    }
  ];

  return (
    <div className="academics-page">
      <section className="page-header academics-hero">
        <div className="container">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-white"
          >
            Academics & Curriculum
          </motion.h1>
          <p className="breadcrumb">Home / Academics</p>
        </div>
      </section>

      <section className="curriculum section bg-white">
        <div className="container">
          <div className="section-header">
            <h2>Our Educational Framework</h2>
            <p>We provide a comprehensive learning path from early childhood to intermediate levels.</p>
          </div>
          
          <div className="curriculum-grid">
            <div className="curr-card">
              <div className="curr-icon"><BookOpen size={40} /></div>
              <h3>Primary Wing (Nursery - Class 5)</h3>
              <p>Focus on foundational literacy, numeracy, and creative expression through play-way and activity-based learning.</p>
              <ul>
                <li>Activity-based learning</li>
                <li>Phonetics & Language skills</li>
                <li>Values & Ethics</li>
              </ul>
            </div>
            
            <div className="curr-card highlight">
              <div className="curr-icon"><BookOpen size={40} /></div>
              <h3>Middle School (Class 6 - Class 8)</h3>
              <p>Transitioning students towards formal academic disciplines while encouraging curiosity and critical thinking.</p>
              <ul>
                <li>UP Board Curriculum</li>
                <li>Computer Education</li>
                <li>Science & Math focus</li>
              </ul>
            </div>
            
            <div className="curr-card">
              <div className="curr-icon"><BookOpen size={40} /></div>
              <h3>Secondary & Intermediate (Class 9 - Class 12)</h3>
              <p>Rigorous academic training for board exams with specialized streams in Science, Commerce, and Arts.</p>
              <ul>
                <li>Specialized Science Labs</li>
                <li>Career Counseling</li>
                <li>Board Exam Prep</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="facilities section">
        <div className="container">
          <div className="section-header">
            <h2>Learning Environment</h2>
            <p>State-of-the-art facilities that support modern education.</p>
          </div>
          
          <div className="facilities-detail-grid">
            {departments.map((dept, i) => (
              <motion.div 
                key={i}
                whileHover={{ scale: 1.02 }}
                className="facility-item"
              >
                <div className="facility-img">
                  <img src={dept.img} alt={dept.title} />
                </div>
                <div className="facility-text">
                  <div className="f-icon">{dept.icon}</div>
                  <h3>{dept.title}</h3>
                  <p>{dept.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="co-curricular section bg-white">
        <div className="container">
          <div className="about-grid">
            <div className="about-content">
              <span className="section-subtitle">Beyond Books</span>
              <h2>Co-Curricular Excellence</h2>
              <p>At MSMD, we believe in the holistic development of our students. Our co-curricular programs are designed to discover and nurture hidden talents.</p>
              <div className="activity-grid">
                <div className="activity-item">
                  <Dumbbell className="act-icon" />
                  <div>
                    <h4>Sports & Games</h4>
                    <p>Kabaddi, Athletics, Archery, and more.</p>
                  </div>
                </div>
                <div className="activity-item">
                  <Music className="act-icon" />
                  <div>
                    <h4>Arts & Culture</h4>
                    <p>Music, Dance, and Drama workshops.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="about-img">
              <img src="/images/images1.webp" alt="Activities" className="rounded-img shadow" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Academics;
