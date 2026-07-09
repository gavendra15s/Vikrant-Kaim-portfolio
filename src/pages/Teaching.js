import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaChalkboardTeacher, FaBook, FaGraduationCap, FaCalendar, FaUsers, FaMicrophone, FaLaptop, FaGlobe } from 'react-icons/fa';
import './Teaching.css';

const Teaching = () => {
  const [courses] = useState([
    {
      _id: '1',
      courseName: 'IEEE Transactions on Microwave Theory and Techniques (IEEE-MTT)',
      courseCode: 'Reviewer',
      level: 'Editorial Service',
      semester: 'Ongoing',
      program: 'Peer Review',
      description:
        'Serves as a peer reviewer evaluating manuscripts on microwave theory, circuits, and techniques for one of the field\u2019s leading IEEE transactions.',
      focus: 'Microwave Theory & Techniques'
    },
    {
      _id: '2',
      courseName: 'IEEE Transactions on Biomedical Engineering (IEEE-TBME)',
      courseCode: 'Reviewer',
      level: 'Editorial Service',
      semester: 'Ongoing',
      program: 'Peer Review',
      description:
        'Reviews manuscripts on biomedical engineering research, including wireless biomedical devices and implantable antenna systems.',
      focus: 'Biomedical Engineering'
    },
    {
      _id: '3',
      courseName: 'IEEE Transactions on Antennas and Propagation (IEEE-TAP)',
      courseCode: 'Reviewer',
      level: 'Editorial Service',
      semester: 'Ongoing',
      program: 'Peer Review',
      description:
        'Reviews manuscripts on antenna design, propagation, and electromagnetics for this flagship IEEE journal.',
      focus: 'Antennas & Propagation'
    },
    {
      _id: '4',
      courseName: 'IEEE Antennas and Wireless Propagation Letters (IEEE-AWPL)',
      courseCode: 'Reviewer',
      level: 'Editorial Service',
      semester: 'Ongoing',
      program: 'Peer Review',
      description:
        'Reviews rapid-communication manuscripts on antenna and wireless propagation research.',
      focus: 'Antennas & Wireless Propagation'
    },
    {
      _id: '5',
      courseName: 'IETE Journal of Research (Taylor & Francis)',
      courseCode: 'Reviewer',
      level: 'Editorial Service',
      semester: 'Ongoing',
      program: 'Peer Review',
      description:
        'Reviews manuscripts spanning electronics and telecommunication engineering research areas.',
      focus: 'Electronics & Telecommunication'
    },
    {
      _id: '6',
      courseName: 'Cell Reports Physical Science',
      courseCode: 'Reviewer',
      level: 'Editorial Service',
      semester: 'Ongoing',
      program: 'Peer Review',
      description:
        'Reviews interdisciplinary manuscripts at the interface of physical sciences and engineering applications.',
      focus: 'Physical Sciences'
    },
    {
      _id: '7',
      courseName: 'Scientific Reports, Nature',
      courseCode: 'Reviewer',
      level: 'Editorial Service',
      semester: 'Ongoing',
      program: 'Peer Review',
      description:
        'Reviews manuscripts across science and engineering disciplines for the Nature-portfolio journal.',
      focus: 'Multidisciplinary Research'
    }
  ]);

  const [conferences] = useState([
    {
      _id: '1',
      title: 'Antenna Design using Artificial Intelligence',
      type: 'Conference',
      venue: 'IEEE International Symposium on Antennas and Propagation and North American Radio Science Meeting, Ottawa, Canada',
      level: 'International',
      date: '13-18 July, 2025',
      sponsoringAgency: 'IEEE'
    },
    {
      _id: '2',
      title: 'Enhancing the 5G Network Systems in Indoor Environments',
      type: 'Conference',
      venue: 'IEEE International Symposium on Antennas and Propagation and North American Radio Science Meeting, Ottawa, Canada',
      level: 'International',
      date: '13-18 July, 2025',
      sponsoringAgency: 'IEEE'
    },
    {
      _id: '3',
      title: 'Dual Band Ingestible Antenna System for Wireless Capsule Endoscopy: Design Challenges',
      type: 'Conference',
      venue: 'IEEE Wireless, Antenna & Microwave Symposium (WAMS), Chennai, India',
      level: 'International',
      date: '5-8 June, 2025',
      sponsoringAgency: 'IEEE'
    },
    {
      _id: '4',
      title: 'A Wearable Dual-Band Circularly Polarized Patch Antenna for Wearable Applications',
      type: 'Conference',
      venue: 'IEEE Wireless, Antenna & Microwave Symposium (WAMS), Chennai, India',
      level: 'International',
      date: '5-8 June, 2025',
      sponsoringAgency: 'IEEE'
    },
    {
      _id: '5',
      title: 'Novel Strategy for Implantable Antenna Design in the vicinity of Anatomical Model for low Simulation Time',
      type: 'Conference',
      venue: 'IEEE Asia-Pacific Microwave Conference (APMC), Bali, Indonesia',
      level: 'International',
      date: '17-20 Nov, 2024',
      sponsoringAgency: 'IEEE'
    },
    {
      _id: '6',
      title: 'Performance Enhancement of 6G Millimeter Wave Systems in Indoor Environments',
      type: 'Conference',
      venue: 'IEEE International Symposium on Antennas and Propagation and ITNC-USNC-URSI Radio Science Meeting, Florence, Italy',
      level: 'International',
      date: '14-19 July, 2024',
      sponsoringAgency: 'IEEE'
    },
    {
      _id: '7',
      title: 'New Strategies for Computational Electromagnetic Simulation of Antennas and Related Circuits in the Context of 5G and Beyond',
      type: 'Conference',
      venue: 'IEEE 10th Asia-Pacific Conference on Antennas and Propagation (APCAP), China',
      level: 'International',
      date: '2022',
      sponsoringAgency: 'IEEE'
    },
    {
      _id: '8',
      title: 'Dual Band Slot Antenna with Suppressed Higher Order Harmonics for Wireless Power Transmission',
      type: 'Conference',
      venue: 'IEEE International Symposium on Antennas and Propagation and USNC-URSI Radio Science Meeting, Singapore',
      level: 'International',
      date: 'Dec, 2021',
      sponsoringAgency: 'IEEE'
    },
    {
      _id: '9',
      title: 'A Dual Band Gysel Power Divider with Wide Band Ratio',
      type: 'Conference',
      venue: 'IEEE Asia-Pacific Microwave Conference (APMC), Singapore',
      level: 'International',
      date: 'Dec, 2019',
      sponsoringAgency: 'IEEE'
    }
  ]);


  const levelColors = {
    'Undergraduate': '#0066cc',
    'Postgraduate': '#28a745',
    'Doctoral': '#dc3545',
    'International': '#9c27b0',
    'National': '#ff9800',
    'Editorial Service': '#607d8b',
    'State': '#795548'
  };

  const typeIcons = {
    'Conference': FaMicrophone,
    'Workshop': FaLaptop,
    'Seminar': FaUsers,
    'Webinar': FaGlobe,
    'Training Programme': FaGraduationCap,
    'Symposium': FaMicrophone
  };

  const [activeTab, setActiveTab] = useState('courses');

  return (
    <div className="teaching">
      <section className="teaching-hero">
        <div className="section-container">
          <div className="hero-text">
            <h1 className="page-title">Teaching & Professional Services</h1>
            <p className="page-subtitle">
              Academic engagement, editorial services, and conference presentations in RF & Microwave Engineering at IIT Delhi
            </p>
          </div>
        </div>
      </section>

<section className="teaching-content">
  <div className="section-container">
    <div className="teaching-overview">
      <h2>Areas of Specialization</h2>
      <div className="specialization-tags">
        <span className="specialization-tag">RF & Microwave Engineering</span>
        <span className="specialization-tag">Applied Electromagnetics</span>
        <span className="specialization-tag">Antennas</span>
        <span className="specialization-tag">Bio-Electromagnetics</span>
        <span className="specialization-tag">Wireless Biomedical Devices (Implantables, Ingestibles, Injectibles)</span>
      </div>
    </div>


          <div className="teaching-tabs">
            <button 
              className={activeTab === 'courses' ? 'active' : ''}
              onClick={() => setActiveTab('courses')}
            >
              <FaBook /> Professional Services
            </button>
            <button 
              className={activeTab === 'conferences' ? 'active' : ''}
              onClick={() => setActiveTab('conferences')}
            >
              <FaMicrophone /> Conference Presentations ({conferences.length})
            </button>
          </div>

          {activeTab === 'courses' && (
            <div className="courses-section">
              <h2>Editorial & Reviewer Roles</h2>
              {courses.length === 0 ? (
                <div className="no-courses">
                  <FaBook size={60} />
                  <p>No professional services available. Check back later!</p>
                </div>
              ) : (
                <div className="courses-grid">
                  {courses.map((course, index) => (
                    <motion.div
                      key={course._id || index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="course-card"
                    >
                      <div className="course-header">
                        <div 
                          className="course-level"
                          style={{ backgroundColor: levelColors[course.level] || '#6c757d' }}
                        >
                          {course.level}
                        </div>
                        <div className="course-program">{course.program}</div>
                      </div>

                      <h3 className="course-name">{course.courseName}</h3>
                      <p className="course-code">{course.courseCode}</p>

                      <div className="course-details">
                        <div className="detail-item">
                          <FaGraduationCap />
                          <span>{course.program}</span>
                        </div>
                        <div className="detail-item">
                          <FaCalendar />
                          <span>{course.semester}</span>
                        </div>
                      </div>

                      <p className="course-description">{course.description}</p>

                      {course.focus && (
                        <div className="course-focus">
                          <strong>Focus Areas:</strong> {course.focus}
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'conferences' && (
            <div className="conferences-section">
              <h2>Conference Presentations & Workshops</h2>
              {conferences.length === 0 ? (
                <div className="no-conferences">
                  <FaMicrophone size={60} />
                  <p>No conference data available.</p>
                </div>
              ) : (
                <div className="conferences-list">
                  {conferences.map((conf, index) => {
                    const TypeIcon = typeIcons[conf.type] || FaMicrophone;
                    return (
                      <motion.div
                        key={conf._id || index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="conference-card"
                      >
                        <div className="conference-header">
                          <div 
                            className="conference-level"
                            style={{ backgroundColor: levelColors[conf.level] || '#6c757d' }}
                          >
                            {conf.level}
                          </div>
                          <div className="conference-type">
                            <TypeIcon />
                            <span>{conf.type}</span>
                          </div>
                        </div>

                        <h3 className="conference-title">{conf.title}</h3>
                        
                        <div className="conference-details">
                          <div className="detail-item">
                            <FaCalendar />
                            <span>{conf.date}</span>
                          </div>
                          <div className="detail-item">
                            <FaGlobe />
                            <span>{conf.venue}</span>
                          </div>
                          {conf.sponsoringAgency && (
                            <div className="detail-item">
                              <FaUsers />
                              <span>Sponsored by: {conf.sponsoringAgency}</span>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Teaching;
