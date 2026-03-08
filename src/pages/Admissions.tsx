import React from 'react';
import { motion } from 'framer-motion';
import { FileText, UserCheck, CreditCard, ClipboardCheck } from 'lucide-react';
import '../styles/Admissions.css';

const Admissions: React.FC = () => {
  const steps = [
    { icon: <FileText />, title: "Inquiry", desc: "Fill out the online enquiry form or visit the school office." },
    { icon: <UserCheck />, title: "Interaction", desc: "A brief interaction with the student and parents." },
    { icon: <ClipboardCheck />, title: "Registration", desc: "Submit the required documents and registration fee." },
    { icon: <CreditCard />, title: "Admission", desc: "Finalize the admission by paying the term fees." },
  ];

  return (
    <div className="admissions-page">
      <section className="page-header admissions-hero">
        <div className="container">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-white"
          >
            Admissions 2026-27
          </motion.h1>
          <p className="breadcrumb">Home / Admissions</p>
        </div>
      </section>

      <section className="admission-process section bg-white">
        <div className="container">
          <div className="section-header">
            <h2>How to Join MSMD</h2>
            <p>A simple 4-step process to secure your child's future.</p>
          </div>
          
          <div className="steps-grid">
            {steps.map((step, i) => (
              <div key={i} className="step-card">
                <div className="step-num">{i + 1}</div>
                <div className="step-icon">{step.icon}</div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="admission-content section">
        <div className="container admission-grid">
          <div className="requirements">
            <span className="section-subtitle">Important Info</span>
            <h2>Documents Required</h2>
            <p>Please ensure you have the following documents ready at the time of admission:</p>
            <ul className="doc-list">
              <li>Original Birth Certificate</li>
              <li>Previous School's Transfer Certificate (TC)</li>
              <li>Aadhar Card of Student & Parents</li>
              <li>Recent Passport-sized Photographs (4)</li>
              <li>Previous Year's Report Card</li>
              <li>Caste Certificate (if applicable)</li>
            </ul>
            
            <div className="help-box shadow">
              <h4>Need Help?</h4>
              <p>Contact our admission cell for any queries.</p>
              <p className="phone">+91 99365 91402</p>
            </div>
          </div>

          <div className="enquiry-form-card shadow">
            <h3>Admission Enquiry Form</h3>
            <p>Fill in the details below, and our team will get back to you shortly.</p>
            <form className="enquiry-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Student Name</label>
                  <input type="text" placeholder="Full name" required />
                </div>
                <div className="form-group">
                  <label>Date of Birth</label>
                  <input type="date" required />
                </div>
              </div>
              
              <div className="form-group">
                <label>Grade Applied For</label>
                <select>
                  <option>Nursery / KG</option>
                  <option>Class 1 - 5</option>
                  <option>Class 6 - 8</option>
                  <option>Class 9 - 10</option>
                  <option>Class 11 - 12 (Science)</option>
                  <option>Class 11 - 12 (Arts/Commerce)</option>
                </select>
              </div>

              <div className="form-group">
                <label>Parent/Guardian Name</label>
                <input type="text" placeholder="Name" required />
              </div>

              <div className="form-group">
                <label>Phone Number</label>
                <input type="tel" placeholder="Mobile number" required />
              </div>

              <div className="form-group">
                <label>Address</label>
                <textarea rows={3} placeholder="Current address"></textarea>
              </div>

              <button type="submit" className="btn btn-secondary w-100">Submit Enquiry</button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Admissions;
