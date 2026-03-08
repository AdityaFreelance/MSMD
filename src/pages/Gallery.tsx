import React from 'react';
import { motion } from 'framer-motion';
import '../styles/Gallery.css';

const Gallery: React.FC = () => {
  const images = [
    { src: "/images/image8.webp", title: "Campus Overview", category: "Campus" },
    { src: "/images/image5.webp", title: "Main Building", category: "Campus" },
    { src: "/images/image7.webp", title: "Students at Play", category: "Activities" },
    { src: "/images/image10.jpg", title: "Principal's Office", category: "Administration" },
    { src: "/images/image4.webp", title: "Science Laboratory", category: "Facilities" },
    { src: "/images/image2.webp", title: "Library Hall", category: "Facilities" },
    { src: "/images/images1.webp", title: "Cultural Event", category: "Events" },
    { src: "/images/image3.webp", title: "Computer Lab", category: "Facilities" },
    { src: "/images/image6.webp", title: "Classroom Session", category: "Academic" },
    { src: "/images/image9.jpg", title: "Staff Room", category: "Administration" },
    { src: "/images/image11.jpg", title: "Annual Day", category: "Events" },
  ];

  return (
    <div className="gallery-page">
      <section className="page-header gallery-hero">
        <div className="container">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-white"
          >
            Campus Gallery
          </motion.h1>
          <p className="breadcrumb">Home / Gallery</p>
        </div>
      </section>

      <section className="gallery-section section">
        <div className="container">
          <div className="section-header">
            <h2>Life at MSMD</h2>
            <p>Capturing moments of learning, joy, and achievement.</p>
          </div>
          
          <div className="masonry-grid">
            {images.map((img, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="masonry-item"
              >
                <img src={img.src} alt={img.title} />
                <div className="item-overlay">
                  <span className="category">{img.category}</span>
                  <h3>{img.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
