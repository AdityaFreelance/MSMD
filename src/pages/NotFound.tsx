import React from 'react';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import { motion } from 'framer-motion';
import '../styles/NotFound.css';

const NotFound: React.FC = () => {
  return (
    <div className="not-found-page">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="container text-center not-found-content"
      >
        <h1 className="error-code">404</h1>
        <h2>Page Not Found</h2>
        <p>The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.</p>
        <Link to="/" className="btn btn-primary btn-home">
          <Home size={18} /> Back to Homepage
        </Link>
      </motion.div>
    </div>
  );
};

export default NotFound;
